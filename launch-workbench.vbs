Set fso = CreateObject("Scripting.FileSystemObject")
Set objShell = CreateObject("WScript.Shell")
baseDir = fso.GetParentFolderName(WScript.ScriptFullName)
strScript = fso.BuildPath(baseDir, "launch-workbench.ps1")
routeArg = "/admin"
If WScript.Arguments.Count > 0 Then
  routeArg = WScript.Arguments(0)
End If
objShell.Run "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File """ & strScript & """ -Route """ & routeArg & """", 0, False
