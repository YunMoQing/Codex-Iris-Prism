using System;
using System.IO;
using System.IO.Compression;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Reflection;
using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading.Tasks;
using System.Windows.Forms;
using System.Web.Script.Serialization;

[assembly:AssemblyTitle("Iris Prism · Codex 双龙版")]
[assembly:AssemblyVersion("1.4.5.0")]
[assembly:AssemblyProduct("Iris Prism for Windows")]

sealed partial class IrisInstall:Form {
    static readonly string Local=Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
    static readonly string InstallRoot=Path.Combine(Local,"IrisPrism");
    static readonly string Target=Path.Combine(InstallRoot,"Twin145");
    const string PreviousHash="BA82A6BF0B57438897848AD1A5CC5F97E0E19C19D5C316EA2DEB1E38FBB8078E";
    static readonly string Desk=Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory);
    static readonly string Shortcut=Path.Combine(Desk,"Codex 双龙版.lnk");
    readonly Color Ink=Color.FromArgb(245,242,253),Muted=Color.FromArgb(193,188,212),Accent=Color.FromArgb(201,183,255);
    readonly Button install=new Button(),quit=new Button();
    readonly CheckBox dark=new CheckBox();
    readonly Label status=new Label();
    readonly ProgressBar progress=new ProgressBar();
    readonly Bitmap sprite;
    bool busy;
    Label TextAt(string text,int x,int y,int w,int h,int size,Color color,bool bold=false){
        Label l=new Label{Text=text,Font=new Font("Microsoft YaHei UI",size,bold?FontStyle.Bold:FontStyle.Regular,GraphicsUnit.Pixel),
            ForeColor=color,BackColor=Color.Transparent,TextAlign=ContentAlignment.MiddleLeft,UseMnemonic=false};
        l.SetBounds(x,y,w,h);Controls.Add(l);return l;
    }
    void ButtonAt(Button b,string s,int x,int w,bool main){
        b.Text=s;b.SetBounds(x,399,w,43);b.FlatStyle=FlatStyle.Flat;b.FlatAppearance.BorderSize=0;
        b.BackColor=main?Accent:Color.FromArgb(50,47,66);b.ForeColor=main?Color.FromArgb(32,23,54):Ink;
        b.Cursor=Cursors.Hand;b.Font=new Font("Microsoft YaHei UI",14,FontStyle.Bold,GraphicsUnit.Pixel);Controls.Add(b);
    }
    IrisInstall(){
        Text="Codex 双龙版   ·   安装";Icon=System.Drawing.Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        BackColor=Color.FromArgb(20,19,28);ForeColor=Ink;
        Font=new Font("Microsoft YaHei UI",14,FontStyle.Regular,GraphicsUnit.Pixel);
        FormBorderStyle=FormBorderStyle.FixedSingle;MaximizeBox=false;StartPosition=FormStartPosition.CenterScreen;
        AutoScaleDimensions=new SizeF(96,96);AutoScaleMode=AutoScaleMode.Dpi;ClientSize=new Size(584,470);DoubleBuffered=true;
        using(var s=Assembly.GetExecutingAssembly().GetManifestResourceStream("pair.png"))
        using(var i=Image.FromStream(s))sprite=new Bitmap(i);
        var art=new PictureBox{BackColor=Color.Transparent};art.SetBounds(448,28,109,64);
        art.Paint+=(s,e)=>{e.Graphics.InterpolationMode=InterpolationMode.NearestNeighbor;e.Graphics.PixelOffsetMode=PixelOffsetMode.Half;
            e.Graphics.DrawImage(sprite,new Rectangle(2,9,102,44),new Rectangle(0,0,51,22),GraphicsUnit.Pixel);};
        Controls.Add(art);
        TextAt("IRIS  PRISM     /     1.4.5                                         WINDOWS  x64",32,18,410,23,12,Accent,true);
        TextAt("黑曜棱镜 · 双龙版",30,42,407,48,29,Ink,true);
        TextAt("请先安装 Codex 桌面版，保存工作并从系统托盘退出 Codex。",33,100,530,25,14,Ink);
        TextAt("安装后，双击桌面「Codex 双龙版」即可加载美化。原图标保留。",33,127,530,25,14,Muted);
        TextAt("安装范围与权限",33,176,516,25,14,Accent,true);
        TextAt("此第三方皮肤使用 Codex Tweaks 的本机调试连接。内置独立 Node.js，\n用于读取本机 Codex 用量事件。首次启用时会单独请求授权。\n仅安装到当前用户目录，不设开机启动。请只安装来自可信来源的文件。",33,206,526,79,13,Muted);
        dark.Text="同时将 Codex 外观设为深色（默认保留当前外观）";dark.Checked=false;
        dark.ForeColor=Ink;dark.BackColor=Color.Transparent;dark.SetBounds(34,300,514,28);Controls.Add(dark);
        status.ForeColor=Muted;status.BackColor=Color.Transparent;status.SetBounds(33,337,525,30);
        status.Font=new Font("Microsoft YaHei UI",12,FontStyle.Regular,GraphicsUnit.Pixel);
        status.Text=@"安装到 %LOCALAPPDATA%\IrisPrism\Twin145 · 保留已安装的 1.4.4";
        Controls.Add(status);progress.SetBounds(34,371,516,5);progress.Visible=false;Controls.Add(progress);
        ButtonAt(quit,"取消",33,105,false);ButtonAt(install,"同意并安装双龙版",324,226,true);
        quit.Click+=(s,e)=>Close();install.Click+=Install;
        CancelButton=quit;
        FormClosing+=(s,e)=>{if(busy)e.Cancel=true;};
    }
    protected override void OnPaintBackground(PaintEventArgs e){
        using(var b=new LinearGradientBrush(ClientRectangle,Color.FromArgb(40,34,63),BackColor,70f))e.Graphics.FillRectangle(b,ClientRectangle);
        using(var p=new Pen(Color.FromArgb(60,55,76)))e.Graphics.DrawLine(p,0,164,ClientSize.Width,164);
    }
    static void Guard(string path){
        if((File.GetAttributes(path)&FileAttributes.ReparsePoint)!=0)throw new IOException("安装路径存在重定向，请改用普通目录。");
    }
    static void Expand(string dir,IProgress<int> report){
        if(Directory.Exists(dir)||File.Exists(dir))throw new IOException("暂存目录已存在。");
        Directory.CreateDirectory(dir);Guard(dir);
        var prefix=Path.GetFullPath(dir)+Path.DirectorySeparatorChar;
        var names=new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        long bytes=0;
        using(var s=Assembly.GetExecutingAssembly().GetManifestResourceStream("files.zip")){
            using(var sha=SHA256.Create()){
                if(BitConverter.ToString(sha.ComputeHash(s)).Replace("-","").ToLowerInvariant()!=ArchiveHash)
                    throw new InvalidDataException("资源校验失败，请重新获取安装包。");
            }
            s.Position=0;
            using(var zip=new ZipArchive(s,ZipArchiveMode.Read)){
                if(zip.Entries.Count!=Count)throw new InvalidDataException("安装包不完整。");
                int last=-1;
                foreach(var entry in zip.Entries){
                    var name=entry.FullName.Replace('/','\\');
                    string output=Path.GetFullPath(Path.Combine(dir,name));
                    if(name.Contains(":")||!output.StartsWith(prefix,StringComparison.OrdinalIgnoreCase)||!names.Add(output))
                        throw new InvalidDataException("文件路径异常。");
                    Directory.CreateDirectory(Path.GetDirectoryName(output));
                    using(var input=entry.Open())using(var target=new FileStream(output,FileMode.CreateNew,FileAccess.Write)){
                        input.CopyTo(target);bytes+=target.Length;
                        if(target.Length!=entry.Length||bytes>Total)throw new InvalidDataException("文件长度异常。");
                    }
                    int pct=(int)(bytes*94/Total);
                    if(report!=null&&last!=pct){last=pct;report.Report(pct);}
                }
                if(bytes!=Total)throw new InvalidDataException("文件不完整。");
            }
        }
        Directory.CreateDirectory(Path.Combine(dir,"Host","Tweaks","packages"));
    }
    static string LinkTarget(string dir){return Path.Combine(dir,"Iris.exe");}
    static bool Previous(string dir){
        string path=LinkTarget(dir);
        if(!File.Exists(path))return false;
        Guard(Path.GetDirectoryName(dir));Guard(dir);Guard(path);
        using(var sha=SHA256.Create())using(var stream=File.OpenRead(path))
            return BitConverter.ToString(sha.ComputeHash(stream)).Replace("-","")==PreviousHash;
    }
    static bool CheckLink(string file,string dir){
        if(!File.Exists(file))return false;
        Guard(file);
        dynamic shell=Activator.CreateInstance(Type.GetTypeFromProgID("WScript.Shell"));
        dynamic l=shell.CreateShortcut(file);
        if((string)l.Arguments=="--open"){
            if(String.Equals((string)l.TargetPath,LinkTarget(dir),StringComparison.OrdinalIgnoreCase))return false;
            string old=Path.Combine(Path.GetDirectoryName(dir),"Twin144");
            if(Path.GetFileName(dir)=="Twin145"&&String.Equals((string)l.TargetPath,LinkTarget(old),StringComparison.OrdinalIgnoreCase)&&Previous(old))return true;
        }
        throw new IOException("已存在其他来源的「Codex 双龙版」快捷方式。请先为它改名，原图标已保留。");
    }
    static void MakeLink(string file,string dir){
        if(CheckLink(file,dir)){
            string restore=Path.Combine(Path.GetDirectoryName(file),"Codex 双龙版 (1.4.4).lnk");
            string temp=Path.Combine(Path.GetDirectoryName(file),"iris-"+Guid.NewGuid().ToString("N")+".lnk");
            if(File.Exists(restore))throw new IOException("旧版回退入口已存在，请先为它改名。");
            try{
                MakeLink(temp,dir);
                if(!CheckLink(file,dir))throw new IOException("原快捷方式已更改，已停止升级。");
                File.Copy(file,restore,false);
                File.Replace(temp,file,null);
            }finally{if(File.Exists(temp))File.Delete(temp);}
            return;
        }
        if(File.Exists(file))return;
        dynamic shell=Activator.CreateInstance(Type.GetTypeFromProgID("WScript.Shell"));
        dynamic l=shell.CreateShortcut(file);
        l.TargetPath=LinkTarget(dir);l.Arguments="--open";l.WorkingDirectory=dir;
        l.IconLocation=LinkTarget(dir)+",0";l.Description="启动 Codex 并加载黑曜棱镜双龙版";l.Save();
        if(!File.Exists(file))throw new IOException("桌面快捷方式创建失败。");
        CheckLink(file,dir);
    }
    // Never carry a host state file or an authorization over to a new build.
    static void CopyAppearance(string old,string target){
        string src=old,dst=target;
        foreach(string part in new[]{"Codex Tweaks","State","NodeData","d00269d08f302136"}){
            src=Path.Combine(src,part);dst=Path.Combine(dst,part);
            if(!Directory.Exists(src))return;
            Guard(src);
        }
        string name="iris-preferences.json",input=Path.Combine(src,name);
        if(!File.Exists(input)||File.Exists(Path.Combine(dst,name)))return;
        Guard(input);
        if(new FileInfo(input).Length>8192)return;
        var json=new JavaScriptSerializer{MaxJsonLength=8192,RecursionLimit=4};
        Dictionary<string,object> prefs;
        try{prefs=json.Deserialize<Dictionary<string,object>>(File.ReadAllText(input));}
        catch(ArgumentException){return;}catch(InvalidOperationException){return;}
        if(prefs==null)return;
        var selected=new Dictionary<string,object>();
        foreach(string key in new[]{"motion","pet","baby","roam","work","wallpaper","overview","hud","ripple","side","meter"})
            if(prefs.ContainsKey(key)&&prefs[key] is bool)selected[key]=prefs[key];
        foreach(string key in new[]{"mode","opacity","glow","size","offset"})
            if(prefs.ContainsKey(key)&&prefs[key] is int)selected[key]=prefs[key];
        if(selected.Count==0)return;
        // Only run inside the fresh, isolated extraction directory.
        Directory.CreateDirectory(dst);
        using(var stream=new FileStream(Path.Combine(dst,name),FileMode.CreateNew,FileAccess.Write))
        using(var writer=new StreamWriter(stream,new UTF8Encoding(false)))writer.Write(json.Serialize(selected));
    }
    static bool DarkTheme(string path){
        // Update only an unambiguous desktop setting in an existing local config.
        // Leave managed, redirected, unreadable and nonstandard files untouched.
        if(!File.Exists(path)||new FileInfo(path).Length>1048576)return false;
        Guard(Path.GetDirectoryName(path));Guard(path);
        var enc=new UTF8Encoding(false,true);
        string original=enc.GetString(File.ReadAllBytes(path)),text=original.TrimStart('\uFEFF');
        string nl=text.Contains("\r\n")?"\r\n":"\n";
        var sections=Regex.Matches(text,@"(?ms)^\s*?\[desktop\][ \t]*(?:#[^\r\n]*)?(\r?\n|\z).*?(?=^[ \t]*\[|\z)");
        if(sections.Count>1||text.Contains("\"\"\"")||text.Contains("'''"))return false;
        if(sections.Count==1){
            var sec=sections[0];
            var settings=Regex.Matches(sec.Value,@"(?m)^[ \t]*appearanceTheme[ \t]*=[ \t]*""(?<v>system|light|dark)""[ \t]*(?:#.*)?\r?$");
            if(settings.Count==1){
                var mode=settings[0].Groups["v"];
                if(mode.Value=="dark")return true;
                text=text.Remove(sec.Index+mode.Index,mode.Length).Insert(sec.Index+mode.Index,"dark");
            }else{
                if(sec.Value.Contains("appearanceTheme"))return false;
                text=text.Insert(sec.Index+sec.Length,nl+"appearanceTheme = \"dark\""+nl);
            }
        }else{
            if(text.Contains("desktop")||text.Contains("appearanceTheme"))return false;
            text+=nl+"[desktop]"+nl+"appearanceTheme = \"dark\""+nl;
        }
        if(original.StartsWith("\uFEFF",StringComparison.Ordinal))text="\uFEFF"+text;
        var tmp=path+".iris-"+Guid.NewGuid().ToString("N")+".tmp";
        try{
            File.WriteAllBytes(tmp,enc.GetBytes(text));
            if(!String.Equals(enc.GetString(File.ReadAllBytes(path)),original,StringComparison.Ordinal))return false;
            File.Replace(tmp,path,null);return true;
        }finally{if(File.Exists(tmp))File.Delete(tmp);}
    }
    static bool HasOtherHost(){
        foreach(var p in Process.GetProcessesByName("codex-tweaks-backend")){
            using(p){if(!p.HasExited)return true;}
        }
        return false;
    }
    static void Stage(string path,IProgress<int> report){
        if(Directory.Exists(path))throw new IOException("目标目录已存在。");
        string temp=Path.Combine(Path.GetDirectoryName(path),"install-"+Guid.NewGuid().ToString("N"));
        try{
            Expand(temp,report);
            string previous=Path.Combine(Path.GetDirectoryName(path),"Twin144");
            if(Path.GetFileName(path)=="Twin145"&&Previous(previous))CopyAppearance(previous,temp);
            Directory.Move(temp,path);
        }catch{
            if(Directory.Exists(temp)){
                Guard(temp);
                if(Path.GetDirectoryName(Path.GetFullPath(temp))==Path.GetDirectoryName(Path.GetFullPath(path))&&Path.GetFileName(temp).StartsWith("install-"))
                    Directory.Delete(temp,true);
            }
            throw;
        }
    }
    async void Install(object sender,EventArgs e){
        if(busy)return;
        busy=true;install.Enabled=quit.Enabled=dark.Enabled=false;
        try{
            if(String.IsNullOrWhiteSpace(Local)||String.IsNullOrWhiteSpace(Desk)||!Directory.Exists(Desk))throw new IOException("未找到当前用户的桌面目录。");
            CheckLink(Shortcut,Target);
            if(HasOtherHost())throw new IOException("检测到正在运行的 Codex Tweaks 或双龙版。请先退出该启动器，再安装。");
            Directory.CreateDirectory(InstallRoot);Guard(InstallRoot);
            if(Directory.Exists(Target)){
                Guard(Target);
                string path=LinkTarget(Target);Guard(path);
                using(var h=SHA256.Create())using(var input=File.OpenRead(path)){
                    if(BitConverter.ToString(h.ComputeHash(input)).Replace("-","")!=LauncherHash)
                        throw new IOException("安装目录已有其他版本，未覆盖任何文件。");
                }
            }else{
                status.Text="正在校验并安装独立运行环境…";progress.Visible=true;
                var report=new Progress<int>(v=>progress.Value=v);
                await Task.Run(()=>Stage(Target,report));
            }
            MakeLink(Shortcut,Target);
            bool applied=true;
            if(dark.Checked){
                try{
                    string home=Environment.GetEnvironmentVariable("CODEX_HOME");
                    if(String.IsNullOrWhiteSpace(home))home=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.UserProfile),".codex");
                    applied=Path.IsPathRooted(home)&&!home.StartsWith(@"\\")&&DarkTheme(Path.Combine(home,"config.toml"));
                }catch{applied=false;}
            }
            progress.Value=100;
            if(!applied)MessageBox.Show("双龙已安装。原有外观配置未改动，皮肤仍可正常使用。如需深色原生标题栏，请在 Codex 外观设置中选择深色。","已保留原有设置");
            status.Text="安装完成，正在打开 Codex 双龙版…";
            var info=new ProcessStartInfo(LinkTarget(Target),"--open"){WorkingDirectory=Target,UseShellExecute=true};
            Process.Start(info);busy=false;Close();
        }catch(Exception ex){
            MessageBox.Show(this,ex.Message,"安装未完成",MessageBoxButtons.OK,MessageBoxIcon.Warning);
            busy=false;install.Enabled=quit.Enabled=dark.Enabled=true;status.Text="可检查提示后重新尝试。";
        }
    }
    [STAThread] static void Main(){
        Application.EnableVisualStyles();Application.SetCompatibleTextRenderingDefault(false);
        using(var form=new IrisInstall())Application.Run(form);
    }
}
