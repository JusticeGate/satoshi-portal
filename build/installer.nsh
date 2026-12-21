; NSIS hooks for Satoshi Portal. electron-builder includes this file
; (build/installer.nsh) into both the installer and the uninstaller.

!macro customInstall
  ; A visible way to uninstall: Start Menu -> Uninstall Satoshi Portal.
  CreateShortCut "$SMPROGRAMS\Uninstall ${SHORTCUT_NAME}.lnk" "$INSTDIR\${UNINSTALL_FILENAME}" "" "$INSTDIR\${APP_EXECUTABLE_FILENAME}" 0 "" "" "Uninstall ${SHORTCUT_NAME} and delete its chat log and downloaded model"
!macroend

!macro customUnInstall
  ; Runs on uninstall and, with --updated, on update. On an update keep the
  ; chat and the model; on a real uninstall remove every trace.
  ${ifNot} ${isUpdated}
    ; Electron keeps the chat log and the model cache in the user's app data:
    ; %APPDATA%\Satoshi Portal (product name) and %APPDATA%\satoshi-portal.
    ${if} $installMode == "all"
      SetShellVarContext current
    ${endif}
    RMDir /r "$APPDATA\${APP_FILENAME}"
    RMDir /r "$APPDATA\${APP_PACKAGE_NAME}"
    ${if} $installMode == "all"
      SetShellVarContext all
    ${endif}
    ; Any crash reports folder, and the installer copy electron-builder keeps
    ; in %LOCALAPPDATA%\satoshi-portal-updater\installer.exe.
    RMDir /r "$LOCALAPPDATA\Satoshi Portal"
    RMDir /r "$LOCALAPPDATA\${APP_PACKAGE_NAME}-updater"
  ${endif}

  ${ifNot} ${isKeepShortcuts}
    ; The stock uninstaller removes the shortcuts it recorded; remove these by
    ; name too so nothing is left if the record is gone.
    Delete "$SMPROGRAMS\Uninstall ${SHORTCUT_NAME}.lnk"
    Delete "$SMPROGRAMS\${SHORTCUT_NAME}.lnk"
    Delete "$DESKTOP\${SHORTCUT_NAME}.lnk"
  ${endif}
!macroend
