"use client";
import React from 'react'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { BadgeCheck,UserRoundCheck,ChartSpline,ClockArrowUp} from 'lucide-react'
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from '@/components/ui/button'
import EditUserSheet from '@/components/EditUserSheet'
import { Progress } from "@/components/ui/progress"
import CardList from '@/components/CardList';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import AppLineChart from '@/components/AppLineChart';
const page = () => {
      const [progress, setProgress] = React.useState(13)
    React.useEffect(() => {
    const timer = setTimeout(() => setProgress(66), 500)
    return () => clearTimeout(timer)
    }, [])
  return (
    <div>
        {/* breadcrumb */}
        <Breadcrumb>
            <BreadcrumbList>
            <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
            <BreadcrumbLink href="/components">...</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
            <BreadcrumbPage>John Doe</BreadcrumbPage>
            </BreadcrumbItem>
            </BreadcrumbList>
        </Breadcrumb>


        {/* container div */}
        <div className='w-full mt-4 flex flex-col xl:flex-row gap-8'>

        {/* levi div */}
        <div className='w-full xl:w-1/3 space-y-6'>
                <div className='p-4 bg-primary-foreground rounded-lg'>
                        <h1 className='font-medium'>User Badges</h1>
                        <div className='flex gap-4 mt-4'>
                                {/* hover item */}
                                <HoverCard>
                                <HoverCardTrigger >
                                    <BadgeCheck size={36} className='rounded-full bg-blue-500/30 border-1 border-blue-500/50 p-2'/>
                                </HoverCardTrigger>
                                <HoverCardContent>
                                    <h1 className='font-bold mb-2'>Verified User</h1>
                                     <p className='text-sm text-muted-foreground'>This user has been verified by the admin</p>
                                </HoverCardContent>
                                </HoverCard>
                                {/* hover item */}
                                <HoverCard>
                                <HoverCardTrigger >
                                    <UserRoundCheck size={36} className='rounded-full bg-blue-500/30 border-1 border-blue-500/50 p-2'/>
                                </HoverCardTrigger>
                                <HoverCardContent>
                                    <h1 className='font-bold mb-2'>Verified User</h1>
                                     <p className='text-sm text-muted-foreground'>This user has been verified by the admin</p>
                                </HoverCardContent>
                                </HoverCard>
                                {/* hover item */}
                                <HoverCard>
                                <HoverCardTrigger >
                                    <ChartSpline size={36} className='rounded-full bg-blue-500/30 border-1 border-blue-500/50 p-2'/>
                                </HoverCardTrigger>
                                <HoverCardContent>
                                    <h1 className='font-bold mb-2'>Verified User</h1>
                                     <p className='text-sm text-muted-foreground'>This user has been verified by the admin</p>
                                </HoverCardContent>
                                </HoverCard>
                                {/* hover item */}
                                <HoverCard>
                                <HoverCardTrigger >
                                    <BadgeCheck size={36} className='rounded-full bg-blue-500/30 border-1 border-blue-500/50 p-2'/>
                                </HoverCardTrigger>
                                <HoverCardContent>
                                    <h1 className='font-bold mb-2'>Verified User</h1>
                                     <p className='text-sm text-muted-foreground'>This user has been verified by the admin</p>
                                </HoverCardContent>
                                </HoverCard>
                        </div>
                </div>
                <div className='p-4 bg-primary-foreground rounded-lg'>
                        {/* h1 i button */}
                        <div className='flex items-center justify-between'>
                                <h1 className='font-bold'>User Information</h1>
                                <Sheet>
                                <SheetTrigger>
                                    <Button>Edit User</Button>
                                </SheetTrigger>
                                {/* ovde ide forma */}
                                <EditUserSheet />
                                </Sheet>
                        </div>
                        <div className='flex flex-col space-y-6'>
                            {/* span i progres */}
                            <div className='flex flex-col gap-2 mb-8'>
                            <span className='py-2 text-gray-500 text-xs'>Profile Competion</span>
                            <Progress value={progress} className="w-[70%]" />
                            </div>
                            <div className='space-y-2 my-2'>
                                <h1 className='text-sm'>Username:<span className='font-bold ml-1.5'>John Doe</span></h1>
                                <h1 className='text-sm'>Email:<span className='font-bold ml-1.5'>johndoe@gmail.com</span></h1>
                                <h1 className='text-sm'>Phone:<span className='font-bold ml-1.5'>+0123456789</span></h1>
                            </div>

                        </div>
                </div>
                <div className='bg-primary-foreground p-4 rounded-lg'>
                    <CardList title='Recent Transactions'/>
                </div>
        </div>

        {/* desni div */}
        <div className='w-full xl:w-2/3 space-y-6'>
            <div className='rounded-lg bg-primary-foreground p-4'>
                <div className='flex gap-4 flex-row'>
                <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <h1 className='text-xl'>John Doe</h1>
                </div>
                <p className='text-sm py-4'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus tempora tempore reprehenderit, aperiam vitae quo assumenda! Quos, enim ipsa! Consequatur id cum autem impedit a modi laudantium mollitia nesciunt magni.
                </p>
            </div>
            <div className='p-4 rounded-lg bg-primary-foreground space-y-6'>
                <h1 className='text-xl font-bold'>User Activities</h1>
                <AppLineChart />
            </div>
        </div>
        </div>
    </div>
  )
}

export default page