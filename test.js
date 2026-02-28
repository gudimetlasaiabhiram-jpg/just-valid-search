var fs = new ActiveXObject('Scripting.FileSystemObject');
try {
    eval('var mockData = [];');
    eval(WScript.Arguments(0));
} catch(e) {
    WScript.Echo('Error at line 3: ' + e.message);
}
