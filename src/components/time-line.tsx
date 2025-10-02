"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Clock, ChevronLeft, ChevronRight, User } from 'lucide-react';
import TimeLine from '@/types/Timeline';
import { useState } from 'react';
import timelineData from '@/data/time-line-data';
import data, { Event } from '@/data/data';

// Sample data for demonstration

const getStatusColor = (status: string) => {
    switch (status) {
        case 'completed': return 'bg-primary';
        case 'in-progress': return 'bg-secondary';
        case 'upcoming': return 'bg-muted';
        default: return 'bg-muted';
    }
};

type Category = 'Planning' | 'Design' | 'Development' | 'Testing' | 'Launch';

const getCategoryColor = (category: Category | string) => {
    const colors: Record<Category, string> = {
        'Planning': 'bg-secondary/20 text-secondary',
        'Design': 'bg-primary/20 text-primary',
        'Development': 'bg-blue-500/20 text-blue-500 dark:bg-blue-400/20 dark:text-blue-400',
        'Testing': 'bg-yellow-500/20 text-yellow-500 dark:bg-yellow-400/20 dark:text-yellow-400',
        'Launch': 'bg-green-500/20 text-green-500 dark:bg-green-400/20 dark:text-green-400'
    };
    return colors[category as Category] || 'bg-muted text-muted-foreground';
};

// Vertical Timeline Component
const VerticalTimeline = ({ data }: { data: Event[] }) => {
    return (
        <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-muted"></div>

            <div className="space-y-8">
                {data.map((item) => (
                    <div key={item.year} className="relative flex items-start group">
                        {/* Timeline Dot */}
                        {/* <div className={`relative z-10 w-4 h-4 rounded-full ${getStatusColor(item.status)} border-4 border-white shadow-lg transition-transform group-hover:scale-125`}></div> */}

                        {/* Content Card */}
                        <Card className="ml-8 flex-1 transition-all duration-300 hover:shadow-xl hover:scale-[1.02] border-l-4 border-l-primary">
                            <CardHeader className="pb-3">
                                <div className="flex items-center justify-between flex-wrap gap-2">
                                    <CardTitle className="text-lg font-semibold">{item.year}</CardTitle>
                                    {/* <Badge className={getCategoryColor(item.category)}>{item.category}</Badge> */}
                                </div>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-1">
                                        <Calendar className="w-4 h-4" />
                                        {/* {new Date(item.date).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })} */}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <MapPin className="w-4 h-4" />
                                        {/* {item.location} */}
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <CardDescription className="mb-3">{item.description}</CardDescription>
                                {/* <p className="text-sm text-muted-foreground">{item.description}</p> */}
                            </CardContent>
                        </Card>
                    </div>
                ))}
            </div>
        </div>
    );
};

// Horizontal Timeline Component
const HorizontalTimeline = ({ data }: { data: Event[] }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const visibleItems = 3; // Number of items visible at once

    const nextSlide = () => {
        setCurrentIndex(prev =>
            prev + visibleItems >= data.length ? 0 : prev + 1
        );
    };

    const prevSlide = () => {
        setCurrentIndex(prev =>
            prev === 0 ? Math.max(0, data.length - visibleItems) : prev - 1
        );
    };

    return (
        <div className="relative overflow-hidden">
            {/* Navigation Buttons */}
            <div className="flex justify-between items-center mb-6">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={prevSlide}
                    disabled={currentIndex === 0}
                    className="flex items-center gap-2"
                >
                    <ChevronLeft className="w-4 h-4" />
                    Previous
                </Button>
                <div className="text-sm text-gray-600">
                    {currentIndex + 1} - {Math.min(currentIndex + visibleItems, data.length)} of {data.length}
                </div>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={nextSlide}
                    disabled={currentIndex + visibleItems >= data.length}
                    className="flex items-center gap-2"
                >
                    Next
                    <ChevronRight className="w-4 h-4" />
                </Button>
            </div>

            {/* Timeline Container */}
            <div className="relative">
                {/* Horizontal Line */}
                <div className="absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-muted"></div>

                {/* Timeline Items */}
                <div
                    className="flex transition-transform duration-500 ease-in-out gap-6"
                    style={{
                        transform: `translateX(-${currentIndex * (100 / visibleItems)}%)`,
                        width: `${(data.length / visibleItems) * 100}%`
                    }}
                >
                    {data.map((item, index) => (
                        <div
                            key={item.year}
                            className="flex-shrink-0 relative"
                            style={{ width: `${100 / data.length}%` }}
                        >
                            {/* Timeline Dot */}
                            {/* <div className={`absolute top-20 left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full ${getStatusColor(item.status)} border-4 border-white shadow-lg z-10 transition-transform hover:scale-125`}></div> */}

                            {/* Content Card */}
                            <Card className="mt-32 transition-all duration-300 hover:shadow-xl hover:scale-105 border-t-4 border-t-primary">
                                <CardHeader className="pb-3">
                                    <div className="flex items-center justify-between flex-col gap-2">
                                        {/* <Badge className={getCategoryColor(item.category)}>{item.category}</Badge> */}
                                        {/* <CardTitle className="text-center text-lg font-semibold">{item.title}</CardTitle> */}
                                    </div>
                                    <div className="text-center">
                                        <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground mb-1">
                                            <Calendar className="w-4 h-4" />
                                            {/* {new Date(item.date).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric'
                                            })} */}
                                        </div>
                                        <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                                            <MapPin className="w-4 h-4" />
                                            {/* {item.location} */}
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription className="text-center text-sm">{item.description}</CardDescription>
                                </CardContent>
                            </Card>
                        </div>
                    ))}
                </div>
            </div>

            {/* Progress Indicators */}
            <div className="flex justify-center mt-6 space-x-2">
                {Array.from({ length: Math.ceil(data.length / visibleItems) }).map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index * visibleItems)}
                        className={`w-2 h-2 rounded-full transition-colors ${Math.floor(currentIndex / visibleItems) === index
                                ? 'bg-primary'
                                : 'bg-muted'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};

// Main Component
const TimelineDemo = () => {
    const [activeView, setActiveView] = useState('vertical');

    return (
        <div className="max-w-6xl mx-auto p-6 space-y-8">
            {/* Header */}
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Interactive Timeline Components
                </h1>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    Modern, responsive timeline components built with Next.js and shadcn/ui.
                    Switch between horizontal and vertical layouts to see different presentations of the same data.
                </p>
            </div>

            {/* View Toggle */}
            <div className="flex justify-center">
                <div className="bg-gray-100 p-1 rounded-lg">
                    <Button
                        variant={activeView === 'vertical' ? 'default' : 'outline'}
                        onClick={() => setActiveView('vertical')}
                        className="rounded-md"
                    >
                        Vertical Timeline
                    </Button>
                    <Button
                        variant={activeView === 'horizontal' ? 'default' : 'outline'}
                        onClick={() => setActiveView('horizontal')}
                        className="rounded-md"
                    >
                        Horizontal Timeline
                    </Button>
                </div>
            </div>

            {/* Timeline Display */}
            <div className="bg-white rounded-xl shadow-lg p-8 border">
                {activeView === 'vertical' ? (
                    <VerticalTimeline data={data} />
                ) : (
                    <HorizontalTimeline data={data} />
                )}
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
                <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <Clock className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Responsive Design</h3>
                    <p className="text-sm text-gray-600">Adapts perfectly to all screen sizes and devices</p>
                </Card>

                <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <User className="w-6 h-6 text-purple-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Interactive Elements</h3>
                    <p className="text-sm text-gray-600">Smooth animations and hover effects for better UX</p>
                </Card>

                <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <Calendar className="w-6 h-6 text-green-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Customizable</h3>
                    <p className="text-sm text-gray-600">Easy to modify colors, layouts, and data structure</p>
                </Card>
            </div>
        </div>
    );
};

export default TimelineDemo;