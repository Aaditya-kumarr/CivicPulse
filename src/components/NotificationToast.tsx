import React from "react";
import { CheckCircle } from "lucide-react";

interface NotificationToastProps {
  show: boolean;
  text: string;
  type?: "success" | "info";
}

export const NotificationToast: React.FC<NotificationToastProps> = ({ show, text }) => {
  if (!show) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-xl shadow-2xl border border-slate-800 flex items-center space-x-3 animate-fade-in-up">
      <div className="bg-emerald-500/20 text-emerald-400 p-1 rounded-full">
        <CheckCircle className="w-5 h-5" />
      </div>
      <p className="text-sm font-medium font-display">{text}</p>
    </div>
  );
};
