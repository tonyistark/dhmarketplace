"use client";

import React from 'react';
import { Button } from "@/components/ui/button";
import { AlertTriangle, Trash2 } from "lucide-react";
import { type InstalledApp } from "@/lib/data-service";

interface AppUninstallDialogProps {
  app: InstalledApp | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading?: boolean;
}

export function AppUninstallDialog({ app, isOpen, onClose, onConfirm, isLoading = false }: AppUninstallDialogProps) {
  if (!isOpen || !app) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-900 rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">Uninstall App</h3>
            <p className="text-sm text-muted-foreground">This action cannot be undone</p>
          </div>
        </div>

        <div className="mb-6">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                <span className="text-sm font-bold text-primary">{app.app_name.charAt(0)}</span>
              </div>
              <div>
                <h4 className="font-medium">{app.app_name}</h4>
                <p className="text-xs text-muted-foreground">
                  Installed: {new Date(app.installed_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2 text-sm text-muted-foreground">
            <p>Uninstalling this app will:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Remove all app configurations</li>
              <li>Disable integration features in your DMS</li>
              <li>Stop data synchronization</li>
              <li>Remove enhanced UI elements</li>
            </ul>
          </div>
        </div>

        <div className="flex gap-3">
          <Button 
            variant="outline" 
            onClick={onClose} 
            disabled={isLoading}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button 
            variant="destructive" 
            onClick={onConfirm} 
            disabled={isLoading}
            className="flex-1"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Uninstalling...
              </>
            ) : (
              <>
                <Trash2 className="w-4 h-4 mr-2" />
                Uninstall
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
