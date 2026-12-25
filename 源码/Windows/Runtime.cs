using System;
using System.IO;
using System.Linq;
using System.Security.Cryptography;
using System.Windows.Forms;
using Map=System.Collections.Generic.Dictionary<string,object>;

sealed partial class Iris {
    bool asking, sent, declined;
    static string HashFile(string file){
        using(var input=File.OpenRead(file))
        using(var hash=SHA256.Create())return BitConverter.ToString(hash.ComputeHash(input)).Replace("-","").ToLowerInvariant();
    }
    static void VerifyDistribution(){
        var here=AppDomain.CurrentDomain.BaseDirectory;
        foreach(string item in Files){
            string path=Path.Combine(here,item.Substring(65));
            if(!File.Exists(path)||HashFile(path)!=item.Substring(0,64))throw new InvalidDataException("文件校验失败，请使用原始安装包重新安装。"+Environment.NewLine+Path.GetFileName(path));
        }
        var dir=Path.Combine(here,"Codex Tweaks","Tweaks","packages");
        if(Directory.GetDirectories(dir).Length!=1)throw new InvalidDataException("独立目录中发现其他插件，请先移出。");
    }
    // Only request the local user's permission through the standard host API.
    // No authorization file, preference store or session is distributed.
    bool ConfirmUsage(Map package,Map node){
        if(asking)return false;
        if(!ready||node==null)return true;
        if(true.Equals(Get(node,"authorized"))){declined=false;sent=false;return true;}
        string id=Str(node,"authorizationID");
        if(id.Length==0||sent||declined)return true;
        var build=Get(Get(package,"activeBuild") as Map,"record") as Map;
        if(Str(build,"packageVersion")!="1.4.5"||Str(build,"nodeBundleFingerprint")!=NodeHash||Str(package,"id")!=Id)
            throw new InvalidDataException("统计组件版本不匹配，已取消授权。");
        VerifyDistribution();
        asking=true;
        bool ok;
        try{
            ok=MessageBox.Show("启用双龙完整版需要在本机运行 Node.js 统计组件。它会读取这台电脑的 Codex 会话文件，提取用量事件来显示上下文、缓存、额度和估算速度，保存皮肤偏好。双龙插件不会上传这些记录。\n\n仅在信任此安装包时允许。选择“否”将停止美化启动器，Codex 保持打开。","Codex 双龙版  ·  本机统计权限",MessageBoxButtons.YesNo,MessageBoxIcon.Question,MessageBoxDefaultButton.Button2)==DialogResult.Yes;
        }finally{asking=false;}
        if(!ok){declined=true;Close();return false;}
        sent=true;
        Send("authorizeNodePackage",new {packageID=Id,authorizationID=id});
        Send("getState",new {});
        return true;
    }
}
