import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Clock, Users, Star } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const courses = [
  {
    id: 1,
    title: "Full Stack Web Development",
    description: "Master modern web development with React, Node.js, and database integration. Build real-world applications from scratch.",
    image: "https://images.unsplash.com/photo-1556792189-55769c8dfbac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvZGUlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NTk2MzU4MDV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "12 weeks",
    students: "2,450",
    rating: 4.9,
    level: "Intermediate",
    price: "$299",
    category: "Programming"
  },
  {
    id: 2,
    title: "Digital Marketing Mastery",
    description: "Learn SEO, social media marketing, Google Ads, and analytics to grow any business online effectively.",
    image: "https://images.unsplash.com/photo-1542744095-291d1f67b221?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwbGFwdG9wfGVufDF8fHx8MTc1OTU5NjM1OXww&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "8 weeks",
    students: "1,890",
    rating: 4.8,
    level: "Beginner",
    price: "$199",
    category: "Marketing"
  },
  {
    id: 3,
    title: "Business Leadership & Management",
    description: "Develop essential leadership skills, strategic thinking, and team management capabilities for modern business.",
    image: "https://images.unsplash.com/photo-1707301280425-475534ec3cc1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBwcmVzZW50YXRpb258ZW58MXx8fHwxNzU5NjM1ODA1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "10 weeks",
    students: "1,234",
    rating: 4.7,
    level: "Advanced",
    price: "$399",
    category: "Business"
  }
];

export function Courses() {
  return (
    <section id="courses" className="py-24 sm:py-32 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl sm:text-4xl tracking-tight text-gray-900">
            Popular Course Modules
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Discover our most sought-after courses designed to accelerate your career growth and skill development.
          </p>
        </div>
        
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {courses.map((course) => (
            <Card key={course.id} className="overflow-hidden bg-white shadow-lg hover:shadow-xl transition-shadow">
              <div className="relative">
                <ImageWithFallback
                  src={course.image}
                  alt={course.title}
                  className="h-48 w-full object-cover"
                />
                <Badge className="absolute top-4 left-4 bg-orange-600">{course.category}</Badge>
                <Badge 
                  variant="secondary" 
                  className="absolute top-4 right-4"
                >
                  {course.level}
                </Badge>
              </div>
              
              <CardHeader>
                <CardTitle className="line-clamp-2">{course.title}</CardTitle>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {course.duration}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    {course.students}
                  </div>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 mr-1 fill-yellow-400 text-yellow-400" />
                    {course.rating}
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <p className="text-gray-600 line-clamp-3">{course.description}</p>
              </CardContent>
              
              <CardFooter className="flex items-center justify-between">
                <span className="text-2xl text-orange-600">{course.price}</span>
                <Button className="bg-orange-600 hover:bg-orange-700">
                  Enroll Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <Button variant="outline" size="lg" className="border-orange-500 text-orange-600 hover:bg-orange-50">
            View All Courses
          </Button>
        </div>
      </div>
    </section>
  );
}