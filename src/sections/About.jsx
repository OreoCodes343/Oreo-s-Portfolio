import { Code2, Puzzle, Brain, Smile } from "lucide-react"


const highlights = [
  {
    icon: Code2,
    title: "Coding",
    description:
      "Using HTML, CSS, and JavaScript to build fun and interactive educational games.",
  },
  {
    icon: Puzzle,
    title: "Problem Solving",
    description:
      "Designing creative challenges and puzzles that help kids learn through play.",
  },
  {
    icon: Brain,
    title: "Learning",
    description:
      "Creating educational experiences that make learning exciting for ages 6–15.",
  },
  {
    icon: Smile,
    title: "Fun First",
    description:
      "Making colourful, engaging games that keep children smiling while they learn.",
  },
]
export const About = () => {
    return <section id="about" className="py-32 relative overflow-hidden">
        <div className="contianer mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* Left Column */}
                <div className="space-y-8">
                    <div className="animate-fade-in">
                        <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">About Me</span>
                    </div>
                

                    <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
                        Building the future, 
                        <span className="font-serif italic font-normal text-white">
                        one component at a time
                        </span>
                    </h2>

                    <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
                        <p>
                            I am a passionate game developer with some experience creating games for children and teens with educational functions and eye-catching designs.
                        </p>
                        <br />
                        <p>
                            My journey started with wanting to teach people or making learning interesting so it would actually want children to learn, with some Javascript, HTML and CSS I was able to start making eye-catching visuals for everyone to love.
                        </p>
                        <br />
                        <p>
                            Other than coding, I like writing books, I am currently working on one right now: The Files of the CSCE. I love fiction; and creative writing has always been in my heart.
                        </p>
                    </div>
                    <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-dealy-300">
                        <p className="text-lg font-medium italic text-foreground">"My mission is to create digital learning experiences and opportunities for children and teens would enjoy as well as learn from. Using stuning visuals and interactive explanations and activities for younger years to love and enjoy."</p>
                    </div>
                </div>

                {/* Right Column - Hilights */}
                    <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

            </div>
        </div>
    </section>
}