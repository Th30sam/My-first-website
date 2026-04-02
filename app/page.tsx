import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import Image from "next/image"

export default function HomePage() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
      <h1 style={{ fontSize: '4rem', textAlign: 'center', margin: 0, fontWeight: 'bold', color: 'blue' }}>Hello Theo</h1>
      <Carousel>
        <CarouselContent>
          <CarouselItem style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Image src="/1.jpg" alt="Image 1" width={500} height={300} />
          </CarouselItem>
          <CarouselItem style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Image src="/2.jpg" alt="Image 2" width={500} height={300} />
          </CarouselItem>
          <CarouselItem style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Image src="/3.jpg" alt="Image 3" width={500} height={300} />
          </CarouselItem>
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </main>
  );
}
