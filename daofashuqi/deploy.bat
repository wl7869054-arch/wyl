@echo off
echo 正在部署到 Surge...
cd /d "E:\桌面\daofashuqi"
echo daofashuqi-tool.surge.sh | npx surge . --domain daofashuqi-tool.surge.sh
echo.
echo 部署完成！
pause
