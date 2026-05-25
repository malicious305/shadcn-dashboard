"use client";
import React from 'react'
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import {
  Popover,
  PopoverContent,
  PopoverTrigger
}

from '@/components/ui/popover'
import { format } from 'date-fns'
import { Calendar } from './ui/calendar'
import { Button } from './ui/button';
import { CalendarIcon } from 'lucide-react';
import { Card } from './ui/card';
import { Checkbox } from './ui/checkbox';
const TodoList = () => {
    const [date, setDate] = React.useState<Date | undefined>(new Date())
  return (
    <div className='py-4 flex flex-col items-center space-y-2'>
        {/* calendar */}
        <Popover>
            <PopoverTrigger asChild>
                    <Button className='w-full'>
                        <CalendarIcon />
                        {date ? format(date,"PPP") : <span>Pick a date</span>}
                    </Button>
            </PopoverTrigger>
            <PopoverContent>
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="rounded-lg border"
                    captionLayout="dropdown"
                />
            </PopoverContent>
        </Popover>


        {/* todo list */}
    <ScrollArea className="max-h-[400px] mt-4 w-full rounded-md border p-4 overflow-y-auto">
             {/* item */}
             <Card className='p-4 mb-2'>
                    <div className='flex items-center gap-4'>
                            <Checkbox id='item1' checked/>
                            <label htmlFor='item1' className='text-sm text-muted-background'>
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit.

 
                            </label>
                    </div>
             </Card>
             {/* item */}
             <Card className='p-4 mb-2'>
                    <div className='flex items-center gap-4'>
                            <Checkbox id='item1' />
                            <label htmlFor='item1' className='text-sm text-muted-background'>
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit.

 
                            </label>
                    </div>
             </Card>
             {/* item */}
             <Card className='p-4 mb-2'>
                    <div className='flex items-center gap-4'>
                            <Checkbox id='item1' checked/>
                            <label htmlFor='item1' className='text-sm text-muted-background'>
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit.

 
                            </label>
                    </div>
             </Card>
             {/* item */}
             <Card className='p-4 mb-2'>
                    <div className='flex items-center gap-4'>
                            <Checkbox id='item1' checked/>
                            <label htmlFor='item1' className='text-sm text-muted-background'>
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit.

 
                            </label>
                    </div>
             </Card>
             {/* item */}
             <Card className='p-4 mb-2'>
                    <div className='flex items-center gap-4'>
                            <Checkbox id='item1' checked/>
                            <label htmlFor='item1' className='text-sm text-muted-background'>
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit.

 
                            </label>
                    </div>
             </Card>
             {/* item */}
             <Card className='p-4 mb-2'>
                    <div className='flex items-center gap-4'>
                            <Checkbox id='item1' checked/>
                            <label htmlFor='item1' className='text-sm text-muted-background'>
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit.

 
                            </label>
                    </div>
             </Card>
             {/* item */}
             <Card className='p-4 mb-2'>
                    <div className='flex items-center gap-4'>
                            <Checkbox id='item1' checked/>
                            <label htmlFor='item1' className='text-sm text-muted-background'>
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit.

 
                            </label>
                    </div>
             </Card>
             {/* item */}
             <Card className='p-4 mb-2'>
                    <div className='flex items-center gap-4'>
                            <Checkbox id='item1' checked/>
                            <label htmlFor='item1' className='text-sm text-muted-background'>
                                  Lorem ipsum dolor sit amet consectetur adipisicing elit.

 
                            </label>
                    </div>
             </Card>
             {/* item */}
             <Card className='p-4 mb-2'>
                    <div className='flex items-center gap-4'>
                            <Checkbox id='item1' checked/>
                            <label htmlFor='item1' className='text-sm text-muted-background'>
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit.

 
                            </label>
                    </div>
             </Card>
             {/* item */}
             <Card className='p-4 mb-2'>
                    <div className='flex items-center gap-4'>
                            <Checkbox id='item1' checked/>
                            <label htmlFor='item1' className='text-sm text-muted-background'>
                                   Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                            </label>
                    </div>
             </Card>
             {/* item */}
             <Card className='p-4'>
                    <div className='flex items-center gap-4'>
                            <Checkbox id='item1' checked/>
                            <label htmlFor='item1' className='text-sm text-muted-background'>
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit.

 
                            </label>
                    </div>
             </Card>
    </ScrollArea>
    </div>
    
  )
}

export default TodoList