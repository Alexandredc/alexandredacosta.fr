import Image from 'next/image';

export default function Home() {
  return (
    <div className="relative h-full w-full bg-[url('/images/background.jpg')] bg-cover">
      <div className="absolute inset-0 overflow-auto bg-black bg-opacity-40">
        <div className="container mx-auto flex h-full flex-col justify-between">
          <div className="mt-8 flex flex-col-reverse items-center gap-8 sm:mt-32">
            <div>
              <h1 className="text-center">
                <span className="text-6xl font-bold text-white/80 sm:text-8xl">Alexandre</span>
                <br />
                <span className="text-4xl font-thin text-white/80 sm:text-6xl">DA COSTA</span>
              </h1>
              <div className="mt-4 flex flex-col items-center text-center text-white/60">
                <p className="font-bold">Senior full stack developer.</p>
                <p className="font-extralight">Passion for development and technologies.</p>
              </div>
            </div>
            <div className="h-[140px] w-[140px] overflow-hidden rounded-full sm:h-[200px] sm:w-[200px]">
              <Image src="/images/alexandre_da-costa.jpg" height={285} width={232} alt="Photo d'Alexandre DA COSTA" />
            </div>
          </div>
          <div className="mb-6 flex items-center justify-center gap-6 py-8">
            <a href="https://twitter.com/AlexandreDC94" target="_blank" rel="noreferrer">
              <Image src="/images/svg/twitter.svg" height="30" width="30" alt="Logo twitter" />
            </a>
            <a href="https://www.facebook.com/alexandre.dacosta.562" target="_blank" rel="noreferrer">
              <Image src="/images/svg/facebook.svg" height="30" width="30" alt="Logo twitter" />
            </a>
            <a href="https://www.linkedin.com/in/alexandredacosta1" target="_blank" rel="noreferrer">
              <Image src="/images/svg/linkedin.svg" height="30" width="30" alt="Logo twitter" />
            </a>
            <a href="https://github.com/AlexandreDC" target="_blank" rel="noreferrer">
              <Image src="/images/svg/github.svg" height="30" width="30" alt="Logo twitter" />
            </a>
            <a href="https://stackoverflow.com/users/2055025/alexandre" target="_blank" rel="noreferrer">
              <Image src="/images/svg/stackoverflow.svg" height="30" width="30" alt="Logo twitter" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
