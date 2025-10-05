import { Button } from "./ui/button";
import { ArrowRight, Play } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section id="home" className="relative bg-gradient-to-br from-orange-50 to-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl sm:text-6xl tracking-tight text-gray-900">
            The place where{' '}
            <span className="text-orange-600">transformations</span>{' '}
            take place
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Unlock your potential with world-class courses designed by industry experts. 
            Join thousands of learners who have transformed their careers with Arux Hub.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700">
              Start Learning Today
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg" className="border-gray-300">
              <Play className="mr-2 h-4 w-4" />
              Watch Demo
            </Button>
          </div>
        </div>
        
        <div className="mt-16 flow-root sm:mt-24">
          <div className="-m-2 rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:-m-4 lg:rounded-2xl lg:p-4">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1758612214917-81d7956c09de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBsZWFybmluZyUyMGVkdWNhdGlvbiUyMHN0dWRlbnRzJTIwbGFwdG9wfGVufDF8fHx8MTc1OTUyNTUwM3ww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Students learning online"
              className="rounded-md bg-white/5 shadow-2xl ring-1 ring-white/10 w-full h-[400px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}