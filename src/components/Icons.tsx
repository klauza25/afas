import { Users, BookOpen, Heart, GraduationCap, Briefcase, Laptop, PenTool, Globe, Award, Calendar, Clock, MapPin, Phone, Mail, CheckCircle, Star, Target, Shield, TrendingUp, ArrowRight, Menu, X, User, Handshake, Send, MessageSquare, Upload, FileText } from 'lucide-react';

// Program Icons
export function PaipIcon({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <div className={`${className} bg-afas-green rounded-full flex items-center justify-center`}>
      <Users className="text-white w-3/5 h-3/5" />
    </div>
  );
}

export function AfasKidsIcon({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <div className={`${className} bg-afas-orange-light rounded-full flex items-center justify-center`}>
      <BookOpen className="text-white w-3/5 h-3/5" />
    </div>
  );
}

export function AfasElykiaIcon({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <div className={`${className} bg-afas-orange rounded-full flex items-center justify-center`}>
      <Heart className="text-white w-3/5 h-3/5" />
    </div>
  );
}

// Training Icons
export function EntrepreneurshipIcon({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <div className={`${className} bg-afas-green/10 rounded-full flex items-center justify-center`}>
      <Briefcase className="text-afas-green w-3/5 h-3/5" />
    </div>
  );
}

export function ComputerIcon({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <div className={`${className} bg-afas-orange/20 rounded-full flex items-center justify-center`}>
      <Laptop className="text-afas-orange w-3/5 h-3/5" />
    </div>
  );
}

export function ArtisanatIcon({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <div className={`${className} bg-afas-green/10 rounded-full flex items-center justify-center`}>
      <PenTool className="text-afas-green w-3/5 h-3/5" />
    </div>
  );
}

export function LanguageIcon({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <div className={`${className} bg-afas-orange/20 rounded-full flex items-center justify-center`}>
      <Globe className="text-afas-orange w-3/5 h-3/5" />
    </div>
  );
}

// Common Icons
export { 
  Users, BookOpen, Heart, GraduationCap, Award, 
  Calendar, Clock, MapPin, Phone, Mail, 
  CheckCircle, Star, Target, Shield, TrendingUp,
  ArrowRight, Menu, X, User, Handshake, 
  Send, MessageSquare, Upload, FileText
};
