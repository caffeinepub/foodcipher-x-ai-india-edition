import { useState } from 'react';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { didYouKnowFacts } from '../data/safetyTips';

export default function DidYouKnow() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % didYouKnowFacts.length);
  };

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + didYouKnowFacts.length) % didYouKnowFacts.length);
  };

  return (
    <div>
      <p className="text-lg mb-4">{didYouKnowFacts[currentIndex]}</p>
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={handlePrevious}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={handleNext}>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
