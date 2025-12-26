"use client";

import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { RadialOrbitalTimeline } from "@/components/ui/radial-orbital-timeline";
import { Camera, Calendar, MapPin, Star, User, MessageCircle, Send } from "lucide-react";
import Image from "next/image";

export default function PhotographyPortfolio() {
  const timelineData = [
    {
      id: 1,
      title: "Wedding Photography",
      date: "2025",
      content: "Captured beautiful moments of 50+ weddings with attention to detail and emotion.",
      category: "Events",
      icon: Camera,
      relatedIds: [2, 3],
      status: "completed" as const,
      energy: 100,
    },
    {
      id: 2,
      title: "Portrait Sessions",
      date: "2025",
      content: "Professional portrait photography for individuals and families.",
      category: "Portraits",
      icon: User,
      relatedIds: [1, 4],
      status: "in-progress" as const,
      energy: 80,
    },
    {
      id: 3,
      title: "Landscape Photography",
      date: "2025",
      content: "Scenic landscape photography showcasing natural beauty.",
      category: "Nature",
      icon: MapPin,
      relatedIds: [1],
      status: "pending" as const,
      energy: 60,
    },
    {
      id: 4,
      title: "Commercial Projects",
      date: "2025",
      content: "Branded content and commercial photography for businesses.",
      category: "Commercial",
      icon: Star,
      relatedIds: [2],
      status: "completed" as const,
      energy: 90,
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section with Container Scroll */}
      <div className="relative pt-20 pb-40">
        <ContainerScroll
          titleComponent={
            <>
              <h1 className="text-4xl md:text-6xl font-bold text-center text-white">
                <span className="block">Capture Life's</span>
                <span className="block text-5xl md:text-7xl bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent mt-2">
                  Beautiful Moments
                </span>
              </h1>
              <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
                Professional photography services for weddings, portraits, events, and commercial projects.
              </p>
            </>
          }
        >
          <div className="relative w-full max-w-4xl mx-auto">
            <Image
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
              alt="Mountain landscape photography"
              width={1200}
              height={600}
              className="rounded-2xl object-cover h-full"
              priority
            />
          </div>
        </ContainerScroll>
      </div>

      {/* Portfolio Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Featured <span className="text-purple-500">Portfolio</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { id: 1, title: "Wedding Collection", category: "Weddings", image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" },
              { id: 2, title: "Portrait Series", category: "Portraits", image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1928&q=80" },
              { id: 3, title: "Nature Landscapes", category: "Nature", image: "https://images.unsplash.com/photo-1506260408121-e353d10b87c7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" },
              { id: 4, title: "Urban Photography", category: "City", image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2015&q=80" },
              { id: 5, title: "Event Coverage", category: "Events", image: "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2026&q=80" },
              { id: 6, title: "Commercial Work", category: "Commercial", image: "https://images.unsplash.com/photo-1551817958-d9d86fb29431?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2024&q=80" },
            ].map((item) => (
              <div key={item.id} className="group relative overflow-hidden rounded-xl">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={400}
                  height={300}
                  className="transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                  <div>
                    <span className="text-purple-400 text-sm font-medium">{item.category}</span>
                    <h3 className="text-xl font-bold mt-1">{item.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            My <span className="text-purple-500">Journey</span>
          </h2>
          <RadialOrbitalTimeline timelineData={timelineData} />
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Book Your <span className="text-purple-500">Session</span>
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
            Ready to capture your special moments? Fill out the form below and I'll get back to you within 24 hours.
          </p>
          
          <div className="bg-gray-800 rounded-2xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <input
                  type="tel"
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="(123) 456-7890"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Event Date</label>
                <input
                  type="date"
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Service Type</label>
                <select className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500">
                  <option>Wedding Photography</option>
                  <option>Portrait Session</option>
                  <option>Event Coverage</option>
                  <option>Commercial Photography</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Tell me about your photography needs..."
                ></textarea>
              </div>
            </div>
            
            <div className="mt-8 flex justify-center">
              <button className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-8 rounded-lg flex items-center transition-colors">
                <Send className="w-5 h-5 mr-2" />
                Send Booking Request
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-gray-800">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <h3 className="text-xl font-bold">Capture Moments</h3>
              <p className="text-gray-400 mt-2">Professional Photography Services</p>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Instagram
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Facebook
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Twitter
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Contact
              </a>
            </div>
          </div>
          <div className="mt-8 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} Capture Moments Photography. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}