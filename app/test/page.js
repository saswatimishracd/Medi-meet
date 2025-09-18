import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { testimonials } from '@/lib/data'
import { Divide } from 'lucide-react'
import React from 'react'

const TestPage = () => {
  return (
 <div className='container mt-22 grid grid-cols-3 gap-10 mx-auto'>
    {testimonials.map((testimonial,index)=>{
            return (
               <div key={index}>
              <Card 
              className="border-emerald-900/20 hover:border-emerald-900/80 transition-all duration-300 pb-5"
              >
                <CardHeader className="pb-2  flex items-center mb-4">
                  <div className='w-12 h-12 rounded-full bg-emerald-900/20 flex items-center justify-center mr-4'>
                    <span className="text-emerald-400 font-bold">{testimonial.initials}</span>
                  </div>
                  <div>
                  <CardTitle className="font-semibold text-white">{testimonial.name}</CardTitle> 
                <p className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
                      </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">&quot;{testimonial.quote}&quot;</p>
                </CardContent>
              </Card>
              </div>
            )
          })}
   </div>    

  )
}

export default TestPage
