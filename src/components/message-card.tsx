import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FlowerIcon, Heart, Star } from 'lucide-react';

export function MessageCard() {
  return (
    <Card className="max-w-2xl mx-auto shadow-2xl rounded-2xl bg-primary/10 border-primary/20">
      <CardHeader className="flex flex-row items-center justify-center space-x-2 sm:space-x-4 pb-4">
        <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-red-400 animate-pulse" />
        <CardTitle className="text-2xl sm:text-3xl font-bold text-primary-foreground text-center">A Special Message</CardTitle>
        <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-red-400 animate-pulse" />
      </CardHeader>
      <CardContent className="text-center px-4 sm:px-6">
        <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
          Happy Birthday, Sakhii! 🎉
          <br />
          On this beautiful day, I wish your life to be as colorful as balloons, as sweet as cake, and as bright as your smile. May every sunrise bring new hope, every sunset leave you with beautiful memories, and every moment in between fill your heart with pure joy. You’re not just special today, you’re a blessing every day. Keep shining, keep smiling, and may this year be your most magical yet. 💐💫
        </p>
        <div className="flex justify-center gap-2 sm:gap-4 mt-6">
          <Star className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400" />
          <FlowerIcon className="w-5 h-5 sm:w-6 sm:h-6 text-pink-400" />
          <Star className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400" />
           <FlowerIcon className="w-5 h-5 sm:w-6 sm:h-6 text-pink-400" />
          <Star className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400" />
        </div>
      </CardContent>
    </Card>
  );
}
