import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Software Engineer at Google",
    avatar: "SJ",
    content: "Arux Hub transformed my career completely! The Full Stack Web Development course was incredibly comprehensive and practical. I landed my dream job at Google just 3 months after completing the program.",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Digital Marketing Manager",
    avatar: "MC",
    content: "The Digital Marketing course exceeded my expectations. The instructors are industry experts who provide real-world insights. My agency's client results improved by 300% after applying what I learned.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Startup Founder",
    avatar: "ER",
    content: "The Business Leadership course gave me the confidence and skills to launch my own startup. The practical frameworks and mentorship were invaluable. Highly recommend Arux Hub to any aspiring entrepreneur.",
    rating: 5,
  },
  {
    id: 4,
    name: "David Thompson",
    role: "Senior Developer",
    avatar: "DT",
    content: "As someone with 10+ years of experience, I was skeptical about online courses. Arux Hub proved me wrong with their cutting-edge curriculum and hands-on projects. It refreshed my skills completely.",
    rating: 5,
  },
  {
    id: 5,
    name: "Lisa Wang",
    role: "Product Manager",
    avatar: "LW",
    content: "The quality of instruction at Arux Hub is unmatched. The courses are well-structured, engaging, and immediately applicable to real work scenarios. It's worth every penny and more.",
    rating: 5,
  },
  {
    id: 6,
    name: "James Wilson",
    role: "Marketing Director",
    avatar: "JW",
    content: "Arux Hub doesn't just teach you theory - they prepare you for the real world. The community support and networking opportunities have been as valuable as the courses themselves.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl sm:text-4xl tracking-tight text-gray-900">
            What Our Students Say
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Join thousands of successful graduates who have transformed their careers with Arux Hub.
          </p>
        </div>
        
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="bg-gray-50 border-none">
              <CardContent className="p-6">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <blockquote className="text-gray-700 mb-6">
                  "{testimonial.content}"
                </blockquote>
                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarImage src={`https://i.pravatar.cc/150?seed=${testimonial.name}`} />
                    <AvatarFallback className="bg-orange-600 text-white">
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="mx-auto max-w-2xl">
            <p className="text-lg text-gray-600">
              Join over <span className="text-orange-600">50,000+</span> students who have successfully completed our courses
            </p>
            <div className="mt-8 flex items-center justify-center space-x-8">
              <div className="text-center">
                <div className="text-3xl text-orange-600">98%</div>
                <div className="text-sm text-gray-600">Completion Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl text-orange-600">4.8/5</div>
                <div className="text-sm text-gray-600">Average Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl text-orange-600">85%</div>
                <div className="text-sm text-gray-600">Career Advancement</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}