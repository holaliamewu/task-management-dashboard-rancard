import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { 
 Form, 
 FormField, 
 FormItem, 
 FormControl, 
 FormLabel, 
 FormMessage } from '../components/ui/form'
import { Input } from '../components/ui/input'
import { Button } from '../components/ui/button'
import { useForm } from 'react-hook-form'

export const Route = createFileRoute('/auth')({
  component: AuthPage,
})


function AuthPage() {

  const [authType, setAuthType] = useState<'login' | 'signup'>('login')
  const form = useForm()
  const onSubmit = (data: any) => {
    console.log('Form submitted:', data)
  }
  
  return (
    <section className='flex flex-col items-center justify-center h-screen w-full bg-gray-50 font-[Manrope]'>
      { authType === 'login' && (
        <section>
        <h1 className='text-lg font-semibold'>Welcome back!</h1>
        <p className='text-sm text-muted-foreground'>Log in to continue tracking your tasks.</p>
        <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 mt-8">
          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Username</FormLabel>
                <FormControl>
                  <Input placeholder="Your username" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input placeholder="********" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <p className='text-[12px] text-blue-500 cursor-pointer' onClick={() => setAuthType('signup')}>
            Sign up instead
          </p>
          <Button type="submit" className='text-[12px] w-full' >Submit</Button>
        </form>
      </Form>
      </section>)}
      { authType === 'signup' && (
      <section>
        <h1 className='text-lg font-semibold'>Get started with Taskman</h1>
        <p className='text-sm text-muted-foreground'>Signup to get started.</p>
        <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Username</FormLabel>
                <FormControl>
                  <Input placeholder="Your name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input placeholder="********" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <p className='text-sm text-blue-500 cursor-pointer' onClick={() => setAuthType('login')}>
            Log in instead
          </p>
          <Button type="submit">Submit</Button>
        </form>
      </Form>
      </section>)}
    </section>
  )
}
