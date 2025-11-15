import { Button } from "@/components/ui/button";
import { Zap, Award, Heart } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  const products = [
    {
      id: 1,
      name: "Vitamina C 1000mg",
      price: 89.90,
      originalPrice: 179.90,
      discount: 50,
      image: "🧪",
    },
    {
      id: 2,
      name: "Protetor Solar SPF 50",
      price: 54.90,
      originalPrice: 109.90,
      discount: 50,
      image: "☀️",
    },
    {
      id: 3,
      name: "Colágeno Hidrolisado",
      price: 79.90,
      originalPrice: 159.90,
      discount: 50,
      image: "💊",
    },
    {
      id: 4,
      name: "Shampoo Neutro",
      price: 34.90,
      originalPrice: 69.90,
      discount: 50,
      image: "🧴",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-secondary/95 backdrop-blur-sm border-b border-accent/20">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo-manifarma.png" alt="Manifarma" className="h-12 w-auto" />
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#produtos" className="text-foreground hover:text-accent transition">
              Produtos
            </a>
            <a href="#promocoes" className="text-foreground hover:text-accent transition">
              Promoções
            </a>
            <a href="#sobre" className="text-foreground hover:text-accent transition">
              Sobre
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="border-accent text-accent hover:bg-accent hover:text-secondary"
            >
              <a href="#">Entrar</a>
            </Button>
            <Button
              asChild
              size="sm"
              className="bg-accent text-secondary hover:bg-accent/90"
            >
              <a href="#">Registre-se</a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block mb-6 px-4 py-2 bg-accent/20 rounded-full border border-accent/40">
              <span className="text-accent font-semibold text-sm">🔥 BLACK FRIDAY 2025</span>
            </div>

            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
              Sua Saúde em
              <span className="block text-accent mt-2">Primeiro Lugar</span>
            </h2>

            <p className="text-xl text-foreground/70 mb-8 max-w-2xl mx-auto">
              Descubra os melhores produtos farmacêuticos com descontos incríveis. Qualidade,
              confiança e bem-estar para você e sua família.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-accent text-secondary hover:bg-accent/90 text-lg px-8"
              >
                Ver Promoções
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-accent text-accent hover:bg-accent/10 text-lg px-8"
              >
                Saiba Mais
              </Button>
            </div>

            {/* Countdown Timer */}
            <div className="mt-12 grid grid-cols-4 gap-4 max-w-md mx-auto">
              {[
                { label: "Dias", value: "02" },
                { label: "Horas", value: "18" },
                { label: "Min", value: "45" },
                { label: "Seg", value: "32" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-secondary border border-accent/30 rounded-lg p-4 text-center"
                >
                  <div className="text-2xl font-bold text-accent">{item.value}</div>
                  <div className="text-xs text-foreground/60 mt-1">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="w-8 h-8" />,
                title: "Entrega Rápida",
                desc: "Receba seus produtos em até 48 horas",
              },
              {
                icon: <Award className="w-8 h-8" />,
                title: "Produtos Certificados",
                desc: "100% originais e com garantia",
              },
              {
                icon: <Heart className="w-8 h-8 text-accent" />,
                title: "Seu Bem-estar",
                desc: "Selecionados com cuidado para você",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-card border border-border rounded-lg p-8 text-center hover:border-accent/50 transition"
              >
                <div className="flex justify-center mb-4 text-accent">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-foreground/60">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="produtos" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Destaques da <span className="text-accent">Black Friday</span>
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              Aproveite os melhores preços em produtos essenciais para sua saúde
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-card border border-border rounded-lg overflow-hidden hover:border-accent/50 transition group cursor-pointer"
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
              >
                {/* Product Image */}
                <div className="relative bg-secondary/30 h-48 flex items-center justify-center overflow-hidden">
                  <div className="text-6xl group-hover:scale-110 transition duration-300">
                    {product.image}
                  </div>

                  {/* Discount Badge */}
                  <div className="absolute top-3 right-3 bg-accent text-secondary px-3 py-1 rounded-full text-sm font-bold">
                    -{product.discount}%
                  </div>

                  {/* Wishlist Button */}

                </div>

                {/* Product Info */}
                <div className="p-4">
                  <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                    {product.name}
                  </h3>

                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-accent">R$ {product.price}</span>
                    <span className="text-sm text-foreground/50 line-through">
                      R$ {product.originalPrice}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="promocoes" className="py-20 bg-gradient-to-r from-secondary to-secondary/80">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-accent mb-4">
            Não Perca as Melhores Ofertas!
          </h2>
          <p className="text-lg text-foreground/80 mb-8 max-w-2xl mx-auto">
            Cadastre-se agora e receba notificações de produtos em promoção
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="seu@email.com"
              className="flex-1 px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder:text-foreground/50 focus:outline-none focus:border-accent"
            />
            <Button className="bg-accent text-secondary hover:bg-accent/90 px-8">
              Inscrever
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-foreground mb-4">Manifarma</h4>
              <p className="text-foreground/60 text-sm">
                Sua farmácia online de confiança com os melhores produtos e preços.
              </p>
            </div>

            {[
              {
                title: "Empresa",
                links: ["Sobre Nós", "Contato", "Carreiras"],
              },
              {
                title: "Suporte",
                links: ["FAQ", "Rastreamento", "Devoluções"],
              },
              {
                title: "Legal",
                links: ["Privacidade", "Termos", "Cookies"],
              },
            ].map((col, idx) => (
              <div key={idx}>
                <h4 className="font-semibold text-foreground mb-4">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link, linkIdx) => (
                    <li key={linkIdx}>
                      <a href="#" className="text-foreground/60 hover:text-accent transition text-sm">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-border pt-8 text-center text-foreground/60 text-sm">
            <p>&copy; 2025 Manifarma. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
