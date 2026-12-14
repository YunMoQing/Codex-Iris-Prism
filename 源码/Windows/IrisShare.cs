using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.IO;
using System.Linq;
using System.Text;
using System.Diagnostics;
using System.Web.Script.Serialization;
using System.Windows.Forms;
using Map = System.Collections.Generic.Dictionary<string, object>;

sealed partial class Iris : Form {
    const string Id = "ct-iris-prism";
    readonly string root = AppDomain.CurrentDomain.BaseDirectory;
    readonly JavaScriptSerializer json = new JavaScriptSerializer { MaxJsonLength = 16000000 };
    readonly Timer poll = new Timer { Interval=2500 };
    
    readonly Color accent=Color.FromArgb(205,182,255), muted=Color.FromArgb(186,181,200);
    Label state, detail, build, note;
    Button action, toggle;
    Process host;
    StreamWriter input;
    int serial;
    bool closing, armed, on, ready, seenRunning;
    // Only the dedicated shortcut starts the tray session. It never arms --once.
    bool shortcutSession, openRequested, launched, wasConnected;
    int shortcutRequests;
    DateTime? idleSince;
    DateTime nextOpen=DateTime.MinValue, checkStartup=DateTime.MaxValue;
    NotifyIcon tray;
    readonly Timer requests=new Timer{ Interval=250 };
    const string InstanceName="Local\\IrisPrismLiteLauncher_v1";
    string kind="", previous="";
    DateTime? stopped;
    Bitmap sheet;
    Label Line(string s, int x, int y, int w, int h, int pt, Color color, bool bold=false){
        var l=new Label{Text=s, ForeColor=color, Font=new Font("Microsoft YaHei UI",pt,bold?FontStyle.Bold:FontStyle.Regular,GraphicsUnit.Pixel),
          TextAlign=ContentAlignment.MiddleLeft,AutoEllipsis=true,UseMnemonic=false};
        l.SetBounds(x,y,w,h); Controls.Add(l); return l;
    }
    Button Btn(int x,int w,bool primary){
        var b = new Button{FlatStyle=FlatStyle.Flat,BackColor=primary?accent:Color.FromArgb(48,45,59),
          ForeColor=primary?BackColor:Color.White, Enabled=false, Cursor=Cursors.Hand};
        b.FlatAppearance.BorderSize=0; b.SetBounds(x,224,w,41); Controls.Add(b); return b;
    }
    Iris(bool once) {
        armed=once;
        Font=new Font("Microsoft YaHei UI",14,FontStyle.Regular,GraphicsUnit.Pixel);
        AutoScaleDimensions=new SizeF(96,96); AutoScaleMode=AutoScaleMode.Dpi;
        ClientSize=new Size(502,325); StartPosition=FormStartPosition.CenterScreen;
        Text="小龙娘启动器  ·  Iris Prism 1.4"; FormBorderStyle=FormBorderStyle.FixedSingle;
        MaximizeBox=false; BackColor=Color.FromArgb(23,22,30); DoubleBuffered=true;
        Line("IRIS PRISM    /    1.4",29,23,310,22,12,accent,true);
        Line("黑曜棱镜 · 双龙",27,48,348,42,25,Color.White,true);
        build=Line("正在读取双龙功能包…",29,91,355,24,14,muted);
        var pic=new PictureBox(); pic.SetBounds(355,38,112,55); Controls.Add(pic);
        using(var stream=GetType().Assembly.GetManifestResourceStream("pair.png"))
        using(var img=Image.FromStream(stream)) sheet=new Bitmap(img);
        pic.Paint+=(s,e)=>{
            e.Graphics.InterpolationMode=InterpolationMode.NearestNeighbor;
            e.Graphics.PixelOffsetMode=PixelOffsetMode.Half;
            e.Graphics.DrawImage(sheet,new Rectangle(0,0,pic.Width,pic.Width*22/51),new Rectangle(0,0,51,22),GraphicsUnit.Pixel);
        };

        state=Line("正在启动 Codex Tweaks…",29,132,448,28,17,accent,true);
        detail=Line("使用本机的 Codex Tweaks 后端。",29,164,448,48,14,Color.White);
        action=Btn(30,241,true); toggle=Btn(284,186,false);
        note=Line("可最小化。关闭启动器会停止管理并取消等待。",29,276,450,34,13,muted);
        action.Click+=(s,e)=>{
            if(kind=="restartRequired"){armed=!armed; Render();}
            else if(kind=="codexNotRunning"){armed=false; Send("openCodex",new {});action.Enabled=false;}
            else if(kind=="connected"){Send("reinject",new {});action.Enabled=false;}
            else Send("getState",new {});
        };
        toggle.Click+=(s,e)=>{
            if(on) armed=false;
            toggle.Enabled=false;
            Send("setPackageEnabled",new {packageID=Id,enabled=!on});
            Send("getState",new {});
        };
        poll.Tick+=(s,e)=>Send("getState",new {});
        Shown+=(s,e)=>{
            if(shortcutSession)Hide();
            StartHost();
        };
    }
    void SetupShortcut(bool shortcut, System.Threading.EventWaitHandle launch, System.Threading.EventWaitHandle manage){
        shortcutSession=openRequested=shortcut;
        shortcutRequests=shortcut?1:0;
        if(shortcut){
            checkStartup=DateTime.UtcNow.AddSeconds(35);
            Icon=System.Drawing.Icon.ExtractAssociatedIcon(Application.ExecutablePath);
            ShowInTaskbar=false;
            WindowState=FormWindowState.Minimized;
            var menu=new ContextMenuStrip();
            menu.Items.Add("打开 Codex 双龙版",null,(s,e)=>RequestOpen());
            menu.Items.Add("管理双龙外观",null,(s,e)=>ShowManager());
            menu.Items.Add("退出启动器",null,(s,e)=>Close());
            tray=new NotifyIcon{
                Icon=Icon,Text="Codex 双龙版 · 正在连接",ContextMenuStrip=menu,Visible=true
            };
            tray.DoubleClick+=(s,e)=>ShowManager();
            Resize+=(s,e)=>{
                if(!closing&&WindowState==FormWindowState.Minimized&&Visible){
                    Hide();ShowInTaskbar=false;
                }
            };
            note.Text="最小化可收进托盘。完全退出 Codex 后，启动器会自动结束。";
        }
        requests.Tick+=(s,e)=>{
            if(manage.WaitOne(0))ShowManager();
            if(launch.WaitOne(0))RequestOpen();
            if(DateTime.UtcNow>=checkStartup){
                checkStartup=DateTime.MaxValue;
                if(!Visible&&!wasConnected)ShowManager();
            }
        };
        requests.Start();
    }
    void ShowManager(){
        if(closing)return;
        ShowInTaskbar=true;
        WindowState=FormWindowState.Normal;
        Show();Activate();
    }
    void RequestOpen(){
        if(closing||DateTime.UtcNow<nextOpen)return;
        idleSince=null;
        if(!poll.Enabled){ShowManager();return;}
        openRequested=true;shortcutRequests++;
        Send("getState",new {});
    }
    // Tweaks launches Codex itself on cold start. A second shortcut invocation
    // asks the owner to activate the existing app, or to launch it if absent.
    void HandleShortcut(){
        if(kind=="launchingCodex"||kind=="waitingForCDP"){
            launched=true;openRequested=false;
        }
        if(kind=="connected")wasConnected=true;
        if(kind!="codexNotRunning")idleSince=null;
        if(openRequested&&(kind=="connected"||kind=="restartRequired"||kind=="codexNotRunning")){
            openRequested=false;idleSince=null;
            if(!ready){ShowManager();return;}
            if(DateTime.UtcNow>=nextOpen){
                nextOpen=DateTime.UtcNow.AddSeconds(2);
                if(kind=="codexNotRunning"){armed=false;launched=true;}
                Send("openCodex",new {});
            }
        }
        if(tray==null)return;
        if(kind=="connected"){
            tray.Text=ready?"Codex 双龙版 · 已连接":"Codex 双龙版 · 外观未启用";
            if(!ready&&launched&&!Visible)ShowManager();
            launched=false;
        }else if(kind=="restartRequired"||kind=="error"||kind=="disabled"){
            tray.Text="Codex 双龙版 · 需要处理";
            if(!Visible&&previous.IndexOf(kind,StringComparison.Ordinal)!=0)ShowManager();
        }else if(kind=="codexNotRunning"&&!armed&&!openRequested&&DateTime.UtcNow>=nextOpen){
            tray.Text="Codex 双龙版 · Codex 已退出";
            if(!idleSince.HasValue)idleSince=DateTime.UtcNow;
            if(!Visible&&wasConnected&&(DateTime.UtcNow-idleSince.Value).TotalSeconds>=6)Close();
            else if(!Visible&&!wasConnected&&(DateTime.UtcNow-idleSince.Value).TotalSeconds>=12)ShowManager();
        }
    }
    void StartHost(){
        try{
            string dir=Path.Combine(root,"Host");
            VerifyDistribution();
            var info=new ProcessStartInfo(Path.Combine(dir,"codex-tweaks-backend.exe")){
                WorkingDirectory=dir,UseShellExecute=false,CreateNoWindow=true,RedirectStandardInput=true,
                RedirectStandardOutput=true,RedirectStandardError=true,StandardOutputEncoding=Encoding.UTF8};
            info.EnvironmentVariables["npm_config_cache"]=Path.Combine(root,"Codex Tweaks","IrisCompiler");
            info.EnvironmentVariables["npm_config_offline"]="true";
            info.EnvironmentVariables["PATH"]=Path.Combine(root,"Runtime")+";"+Environment.GetEnvironmentVariable("PATH");
            host=new Process{StartInfo=info};
            host.OutputDataReceived+=(s,e)=>{
                if(!closing && !IsDisposed && IsHandleCreated)
                    try{BeginInvoke((Action)(()=>Receive(e.Data)));}catch(InvalidOperationException){}
            };
            host.Start();host.BeginOutputReadLine();host.BeginErrorReadLine();
            input=new StreamWriter(host.StandardInput.BaseStream,new UTF8Encoding(false)){AutoFlush=true};
            Send("initialize",new {applicationSupportDirectory=root,cacheDirectory=root,
                bundledPackagesDirectory=Path.Combine(dir,"Tweaks","packages"),
                preferredLanguages=new[]{"zh-CN"},currentVersion="3.5.13",buildNumber="1"});
            Send("getState",new {}); poll.Start();
        }catch(Exception ex){Fail(ex.Message);}
    }
    void Send(string method,object parameters){
        try{input.WriteLine(json.Serialize(new {id=++serial,method=method,@params=parameters}));}
        catch(Exception ex){if(!closing)Fail(ex.Message);}
    }
    void Fail(string why){
        poll.Stop();armed=false;action.Enabled=toggle.Enabled=false;
        state.Text="未能连接 Tweaks 后端";detail.Text=why;Log("backend-error");
        if(shortcutSession&&!Visible)ShowManager();
    }
    static object Get(Map m,string k){object v;return m!=null&&m.TryGetValue(k,out v)?v:null;}
    static string Str(Map m,string k){return Get(m,k) as string ?? "";}
    static object[] Items(Map m,string k){return Get(m,k) as object[] ?? new object[0];}
    void Receive(string line){
        if(closing)return;
        if(line==null){Fail("后台已停止，请重新打开启动器。");return;}
        try{
            var msg=json.DeserializeObject(line) as Map;
            var error=Get(msg,"error") as Map;
            if(error!=null){sent=false;declined=true;note.Text=Str(error,"message");armed=false;openRequested=false;if(shortcutSession&&!Visible)ShowManager();return;}
            var s=(Get(msg,"result")??Get(msg,"data")) as Map;
            var status=Get(s,"status") as Map;
            if(status==null||Get(s,"packages")==null)return;
            kind=Str(status,"kind");
            var package=Items(s,"packages").OfType<Map>().FirstOrDefault(p=>Str(p,"id")==Id);
            bool compiled=Get(package,"activeBuild")!=null;
            on=package!=null && !Items(s,"disabledPackageIDs").Contains(Id);
            string fault=Str(package,"validationError");
            foreach(var key in new[]{"packageBuildErrors","packageRuntimeErrors","packagePayloadErrors"})
                fault+=Str(Get(s,key) as Map,Id);
            bool enabled=true.Equals(Get(s,"enabled"));
            var node=Get(package,"node") as Map;
            bool stats=true.Equals(Get(node,"running"));
            ready=compiled&&enabled&&fault==""&&on;
            build.Text=(compiled?"已编译":"未编译")+"    /    "+(on?"双龙已启用":"双龙已停用")+"    /    "+(stats?"本机统计已连接":on?"统计未连接":"统计已停用");
            toggle.Text=on?"停用双龙":"启用双龙"; toggle.Enabled=compiled&&enabled;
            if(!ConfirmUsage(package,node))return;
            if(kind=="restartRequired" && ready)seenRunning=true;
            if(kind=="connected"||kind=="error")armed=false;
            if(kind!="codexNotRunning")stopped=null;
            if(armed && seenRunning && ready && kind=="codexNotRunning"){
                if(!stopped.HasValue)stopped=DateTime.UtcNow;
                else if((DateTime.UtcNow-stopped.Value).TotalSeconds>=2){
                    armed=false;seenRunning=false;
                    openRequested=false;nextOpen=DateTime.UtcNow.AddSeconds(3);
                    Send("openCodex",new {});kind="launchingCodex";
                }
            }
            Render();
            if(!ready){
                state.Text=!enabled?"Tweaks 已停用":!compiled?"请检查双龙编译状态":!on?"双龙已停用":"功能包异常";
                detail.Text=fault!=""?fault:!on?"重新启用后，可继续连接 Codex。":"请检查 Tweaks 设置或功能包。";
            }else if(kind=="error")detail.Text=Str(status,"message");
            HandleShortcut();
            if(closing)return;
            Log(kind+" stats="+stats+" compiled="+compiled+" enabled="+on+" global="+enabled+" ready="+ready+" once="+armed+" other="+Items(s,"packages").OfType<Map>().Count(p=>Str(p,"id")!=Id&&!Items(s,"disabledPackageIDs").Contains(Str(p,"id")))+" tray="+(tray!=null&&tray.Visible)+" opens="+shortcutRequests);
        }catch(Exception ex){Fail(ex.Message);}
    }
    void Render(){
        action.Enabled=ready;action.Text="刷新状态";
        switch(kind){
          case "restartRequired":
            state.Text=armed?"等待你退出 Codex":"Codex 需要重新启动";
            detail.Text=armed?"保存工作后，在系统托盘右键退出 Codex。启动器会自动重新打开一次，并通过本机调试连接加载双龙。":"可选择在你正常退出后重开一次。启动器不会强制关闭任何窗口。";
            action.Text=armed?"取消自动重开":"退出后自动重开一次";break;
          case "connected":
            state.Text="Tweaks 已连接";detail.Text="右键双龙调整外观，拖动可换位置。悬停用量条查看统计，按 Alt + Shift + I 打开设置。";action.Text="重新加载外观";break;
          case "codexNotRunning":
            state.Text=armed?"即将打开 Codex…":"Codex 已退出";detail.Text="通过 Tweaks 的本机调试连接加载外观。";action.Text="打开并连接 Codex";break;
          case "error":state.Text="连接异常";detail.Text="请检查 Codex 是否已打开。";break;
          default:state.Text="正在连接 Codex…";detail.Text="请保留此窗口，等待桌面应用就绪。";break;
        }
    }
    void Log(string message){
        if(message==previous)return;
        try{File.WriteAllText(Path.Combine(root,"Codex Tweaks","iris-launcher-status.txt"),DateTime.Now.ToString("s")+" "+message);previous=message;}catch(IOException){}catch(UnauthorizedAccessException){}
    }
    protected override void OnFormClosing(FormClosingEventArgs e){
        closing=true;armed=false;poll.Stop();
        requests.Stop();requests.Dispose();
        if(tray!=null){
            tray.Visible=false;
            tray.ContextMenuStrip.Dispose();
            tray.Dispose();tray=null;
        }
        if(input!=null){
            Send("shutdown",new {});
            try{input.Close();host.WaitForExit(1500);}catch(Exception){}
        }
        Log("closed");base.OnFormClosing(e);
    }
    [STAThread] static void Main(string[] args){
        bool first;
        bool shortcut=args.Contains("--open");
        using(var launch=new System.Threading.EventWaitHandle(false,System.Threading.EventResetMode.AutoReset,InstanceName+"_open"))
        using(var manage=new System.Threading.EventWaitHandle(false,System.Threading.EventResetMode.AutoReset,InstanceName+"_manage"))
        using(var mutex=new System.Threading.Mutex(true,InstanceName,out first)){
            if(!first){(shortcut?launch:manage).Set();return;}
            Application.EnableVisualStyles();Application.SetCompatibleTextRenderingDefault(false);
            using(var form=new Iris(!shortcut&&args.Contains("--once"))){
                form.SetupShortcut(shortcut,launch,manage);
                Application.Run(form);
            }
        }
    }
}


sealed partial class Iris {
    const string NodeHash="6663724ffdf6dee05691f3ab7688dec7ae1abb271f5aaaeac17475475480777d";
    static readonly string[] Files={
        "677b0402844fb9f02a80d252472df84663536589a6af8f6e37ae329f0c0bedb3 Codex Tweaks/Tweaks/packages/codex-tweaks-iris-prism/README.md",
        "7253a708590e7c5e2c10f2e3859543294e0b1e838b3dc559e6e75d9ea30ae226 Codex Tweaks/Tweaks/packages/codex-tweaks-iris-prism/src/assets.js",
        "478892b7cc950baff40c7f6225d9506644385aca7066f3e1650ac6c362fccc3c Codex Tweaks/Tweaks/packages/codex-tweaks-iris-prism/src/companions.js",
        "49c58de05e8cd5e394cab400f69362a3a835859ce7061c638cef0e3ead09ada1 Codex Tweaks/Tweaks/packages/codex-tweaks-iris-prism/src/index.js",
        "7d2cbd1aa5b81894a39dd2df2863c3dacf7c42b83d0da30fcc27c46016c52a2b Codex Tweaks/Tweaks/packages/codex-tweaks-iris-prism/src/node.js",
        "b9004fc8d62b0951de99099d8c6a8a7dd61dabd39b1aa9fdd776a93aefcc675f Codex Tweaks/Tweaks/packages/codex-tweaks-iris-prism/src/style.js",
        "9e54c7ef3912d3d2e7f8ce836b9572a21698d8cfbfd5f685b99de2339e734523 Codex Tweaks/Tweaks/packages/codex-tweaks-iris-prism/package.json",
        "9160a1a124a5ccd5893eaf0985383db960772bd689767e1d9ae0f3cc81e25801 Codex Tweaks/PackageBuilds/d00269d08f302136/builds/2f1bd4d342f1eae7fe7ba3e4886e9e4e7f009a5acd808d681085c453f2491f0d-esbuild-0.25.9-70427646/bundle.js",
        "6663724ffdf6dee05691f3ab7688dec7ae1abb271f5aaaeac17475475480777d Codex Tweaks/PackageBuilds/d00269d08f302136/builds/2f1bd4d342f1eae7fe7ba3e4886e9e4e7f009a5acd808d681085c453f2491f0d-esbuild-0.25.9-70427646/node-bundle.cjs",
        "35440b3fba1c9ad48cc07d7739880acf30c6c5f8486ad400664ace4b10a94f7c Codex Tweaks/PackageBuilds/d00269d08f302136/active.json",
        "24e68507bf0c4814b0761874c1de97297e8d0ca8a68b2fcdfebde6b0580f393f Host/codex-tweaks-backend.exe",
        "ba4e6d110e8c1592a1ecd390f6b05f3da124b13871a5be62b341a07a853c6c32 Runtime/node.exe",
        "21b46c69ad6e2f231f02a9e120f4ba6c8e75fef5a45637103002eab99f888ab8 Runtime/npm.cmd",
        "4dd3574f4396fc3b45c52b6ac80fd52be2dd2660d2a153b4cc807dbbfeefa7a0 Runtime/npx.cmd"
    };
}
