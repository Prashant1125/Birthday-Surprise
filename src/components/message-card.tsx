import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FlowerIcon, Heart, Star } from 'lucide-react';

export function MessageCard() {
  return (
    <Card className="max-w-2xl mx-auto shadow-2xl rounded-2xl bg-primary/10 border-primary/20">
      <CardHeader className="flex flex-row items-center justify-center space-x-4 pb-4">
        <Heart className="w-8 h-8 text-red-400 animate-pulse" />
        <CardTitle className="text-3xl font-bold text-primary-foreground">A Special Message</CardTitle>
        <Heart className="w-8 h-8 text-red-400 animate-pulse" />
      </CardHeader>
      <CardContent className="text-center">
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
          Dear Sakhii,
          <br />
          May your day be filled with joy, blessings, and unforgettable moments. Keep shining always.
        </p>
        <div className="flex justify-center gap-4 mt-6">
          <Star className="w-6 h-6 text-yellow-400" />
          <FlowerIcon className="w-6 h-6 text-pink-400" />
          <Star className="w-6 h-6 text-yellow-400" />
           <FlowerIcon className="w-6 h-6 text-pink-400" />
          <Star className="w-6 h-6 text-yellow-400" />
        </div>
      </CardContent>
    </Card>
  );
}
