import React from "react";
import { Tool } from "@/data/scenarios";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Contact, ShieldAlert, Calculator, FileSignature, UploadCloud, 
  Activity, UserPlus, Headset, MessageSquare, ListTodo, FileUp, 
  PenTool, ArrowRightCircle, Building, UserPlus2, Search, CheckSquare, 
  Receipt, LayoutDashboard, FolderPlus, FileSpreadsheet, ScanFace, Zap 
} from "lucide-react";

export const getToolIcon = (iconName: string, className: string = "w-5 h-5") => {
  const icons: Record<string, React.ElementType> = {
    Contact, ShieldAlert, Calculator, FileSignature, UploadCloud,
    Activity, UserPlus, Headset, MessageSquare, ListTodo, FileUp,
    PenTool, ArrowRightCircle, Building, UserPlus2, Search, CheckSquare,
    Receipt, LayoutDashboard, FolderPlus, FileSpreadsheet, ScanFace, Zap
  };
  const Icon = icons[iconName] || MessageSquare;
  return <Icon className={className} />;
};

interface ToolCardProps {
  tool: Tool;
  onViewDemo: (tool: Tool) => void;
}

export function ToolCard({ tool, onViewDemo }: ToolCardProps) {
  const getBadgeVariant = (badge: string) => {
    switch (badge) {
      case "CRM Write": return "default";
      case "CRM Read": return "secondary";
      case "Document": return "outline";
      case "AI Routed": return "destructive";
      default: return "secondary";
    }
  };

  return (
    <Card className="flex flex-col h-full bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-primary/10 border-l-4 border-l-transparent hover:border-l-brand-primary group">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start mb-2">
          <div className="p-2.5 rounded-lg bg-slate-100 text-[#0077BB] group-hover:bg-[#0077BB] group-hover:text-white transition-colors">
            {getToolIcon(tool.icon)}
          </div>
          <Badge variant={getBadgeVariant(tool.badge)} className={tool.badge === "Document" ? "bg-amber-100 text-amber-800 border-amber-200" : tool.badge === "AI Routed" ? "bg-purple-100 text-purple-800 border-none" : ""}>
            {tool.badge}
          </Badge>
        </div>
        <CardTitle className="text-xl leading-tight font-bold text-slate-900">{tool.name}</CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-sm text-slate-600 leading-relaxed font-medium">
          {tool.description}
        </p>
      </CardContent>
      <CardFooter className="pt-0">
        <Button 
          variant="outline" 
          className="w-full justify-between group-hover:bg-[#0077BB] group-hover:text-white group-hover:border-[#0077BB] transition-colors"
          onClick={() => onViewDemo(tool)}
        >
          <span>View demo</span>
          <ArrowRightCircle className="w-4 h-4 opacity-70 group-hover:opacity-100" />
        </Button>
      </CardFooter>
    </Card>
  );
}
