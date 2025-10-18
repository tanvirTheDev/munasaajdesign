"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Award,
  CheckCircle,
  Cog,
  Factory,
  Globe,
  Mail,
  MapPin,
  Phone,
  Shield,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const customers = [
    { name: "ROSSINI", country: "Italy" },
    { name: "INSTYLE", country: "Italy" },
    { name: "Switch", country: "U.S.A" },
    { name: "Tressco", country: "France" },
    { name: "Unimodes", country: "France" },
    { name: "URVINA GROUP", country: "SPAIN" },
    { name: "GIGA", country: "France" },
    { name: "Lee Copper", country: "France" },
    { name: "SAHARA", country: "Poland" },
    { name: "Sonnybono", country: "Italy" },
    { name: "Valento", country: "Spain" },
    { name: "GL ITALIA", country: "Italy" },
    { name: "Delta Clothing", country: "U.S.A" },
  ];

  const machineryData = [
    {
      category: "Knitting Machines",
      count: "25 Sets",
      brand: "HUBTER Taiwan, TAHCHIN Taiwan",
      icon: Cog,
    },
    {
      category: "Sewing Machines",
      count: "454 Sets",
      brand: "Sun star (China), DFB (Japan)",
      icon: Factory,
    },
    {
      category: "Cutting Machines",
      count: "8 Sets",
      brand: "Sun star KSAUV10, SPS/B-BH3000K",
      icon: Zap,
    },
    {
      category: "Finishing Equipment",
      count: "28 Sets",
      brand: "Steam Iron, Vacuum Tables",
      icon: CheckCircle,
    },
  ];

  const stats = [
    { number: "250+", label: "Employees", icon: Users },
    { number: "13", label: "Countries", icon: Globe },
    { number: "515+", label: "Machines", icon: Cog },
    { number: "100%", label: "Export", icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-md sticky top-0 z-50 glass-effect">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 animate-slide-in-left">
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-accent/80 rounded-xl flex items-center justify-center animate-pulse-glow">
                <Factory className="w-7 h-7 text-accent-foreground animate-float" />
              </div>
              <div>
                <h1 className="text-xl font-bold gradient-text">
                  MUNA SAAJ DESIGN
                </h1>
                <p className="text-sm text-muted-foreground">
                  100% Export Oriented Garments
                </p>
              </div>
            </div>
            <nav className="hidden md:flex space-x-6 animate-slide-in-right">
              <a
                href="#about"
                className="text-foreground hover:text-accent transition-all duration-300 hover:scale-105"
              >
                About
              </a>
              <a
                href="#capabilities"
                className="text-foreground hover:text-accent transition-all duration-300 hover:scale-105"
              >
                Capabilities
              </a>
              <a
                href="#customers"
                className="text-foreground hover:text-accent transition-all duration-300 hover:scale-105"
              >
                Customers
              </a>
              <a
                href="#contact"
                className="text-foreground hover:text-accent transition-all duration-300 hover:scale-105"
              >
                Contact
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-background via-muted/30 to-accent/5 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-accent rounded-full animate-float"></div>
          <div
            className="absolute bottom-20 right-10 w-24 h-24 bg-accent/60 rounded-full animate-float"
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className="absolute top-1/2 left-1/3 w-16 h-16 bg-accent/40 rounded-full animate-float"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        <div className="container mx-auto px-4 relative">
          <div
            className={`text-center max-w-5xl mx-auto ${
              isVisible ? "animate-fade-in-scale" : "opacity-0"
            }`}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-8 text-balance leading-tight">
              Leading{" "}
              <span className="gradient-text">Garment Manufacturing</span>{" "}
              Excellence
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 text-pretty leading-relaxed">
              A 100% export-oriented composite knit factory located 1 kilometer
              from Dhaka, Bangladesh. Committed to quality, safety, and ethical
              manufacturing practices.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center animate-bounce-in animate-delay-300">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-lg px-8 py-4 hover-lift animate-pulse-glow"
              >
                <Globe className="w-6 h-6 mr-3" />
                Our Capabilities
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-4 hover-lift border-2 bg-transparent"
              >
                <Phone className="w-6 h-6 mr-3" />
                Get In Touch
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-accent text-accent-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 stagger-animation">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <stat.icon
                    className="w-12 h-12 animate-rotate-in"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  />
                </div>
                <div className="text-4xl md:text-5xl font-bold mb-2 gradient-text">
                  {stat.number}
                </div>
                <div className="text-accent-foreground/80 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Factory Image */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div
            className={`${
              isVisible
                ? "animate-fade-in-scale animate-delay-200"
                : "opacity-0"
            }`}
          >
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Factory-Profile-1.jpg-MdMopdxxj7btEiSOJAdbfX97Mmopgt.jpeg"
              alt="Muna Saaj Design Factory Floor"
              className="w-full max-w-5xl mx-auto rounded-2xl shadow-2xl hover-lift"
              style={{ transform: `translateY(${scrollY * 0.1}px)` }}
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-24 bg-gradient-to-r from-muted/20 to-accent/5"
      >
        <div className="container mx-auto px-4">
          <div
            className={`${
              isVisible
                ? "animate-slide-in-left animate-delay-300"
                : "opacity-0"
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
              About Muna Saaj Design
            </h2>
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  MUNA SAAJ DESIGN is a 100% Export Oriented Composite Knit
                  Factory, strategically located just 1 kilometer from Capital
                  City Dhaka, Bangladesh. Our facility is fully compliant with
                  state-of-the-art manufacturing standards.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We are committed to ensuring health & safety, pure drinking
                  water, sanitation, child care centre, as well as free & fair
                  working environment. Our operations are completely free from
                  any kind of Child Labor, fully implementing Labor Laws, ILO
                  Conventions and Buyer's Standard Code of Conduct.
                </p>
                <div className="grid grid-cols-2 gap-6 stagger-animation">
                  <div className="flex items-center space-x-3 card-hover p-4 rounded-lg bg-card">
                    <CheckCircle className="w-6 h-6 text-accent animate-pulse-glow" />
                    <span className="font-medium">BSCI Certified</span>
                  </div>
                  <div className="flex items-center space-x-3 card-hover p-4 rounded-lg bg-card">
                    <Award className="w-6 h-6 text-accent animate-pulse-glow" />
                    <span className="font-medium">OEKO-TEX Standard</span>
                  </div>
                  <div className="flex items-center space-x-3 card-hover p-4 rounded-lg bg-card">
                    <Users className="w-6 h-6 text-accent animate-pulse-glow" />
                    <span className="font-medium">250+ Employees</span>
                  </div>
                  <div className="flex items-center space-x-3 card-hover p-4 rounded-lg bg-card">
                    <Factory className="w-6 h-6 text-accent animate-pulse-glow" />
                    <span className="font-medium">Modern Facilities</span>
                  </div>
                </div>
              </div>
              <div className="animate-slide-in-right animate-delay-400">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Factory-Profile-7.jpg-Nxm2AMbuNvLnJQyDOOfOeioOcyWTM5.jpeg"
                  alt="Factory Overview"
                  className="w-full rounded-2xl shadow-2xl hover-lift"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Production Capacity */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
            Production Capacity & Quality
          </h2>
          <div className="grid md:grid-cols-3 gap-8 stagger-animation">
            <Card className="card-hover border-2 hover:border-accent/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3 text-xl">
                  <TrendingUp className="w-8 h-8 text-accent animate-pulse-glow" />
                  <span>Daily Production</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center p-6 bg-gradient-to-br from-accent/10 to-accent/5 rounded-xl">
                  <p className="text-4xl font-bold text-accent mb-2">10,000</p>
                  <p className="text-muted-foreground">
                    Basic T-Shirts per day
                  </p>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-accent/10 to-accent/5 rounded-xl">
                  <p className="text-4xl font-bold text-accent mb-2">1,500</p>
                  <p className="text-muted-foreground">Polo & Others per day</p>
                </div>
              </CardContent>
            </Card>

            <Card className="card-hover border-2 hover:border-accent/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3 text-xl">
                  <Shield className="w-8 h-8 text-accent animate-pulse-glow" />
                  <span>Quality Control</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Quality checking at production steps by skilled technical
                  experts. Pre-shipment quality inspection to comply with client
                  specifications.
                </p>
              </CardContent>
            </Card>

            <Card className="card-hover border-2 hover:border-accent/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3 text-xl">
                  <Zap className="w-8 h-8 text-accent animate-pulse-glow" />
                  <span>Welfare Facilities</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-muted-foreground space-y-3 text-lg">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-accent" />
                    <span>Child Care Centre</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-accent" />
                    <span>Medical Centre</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-accent" />
                    <span>Dining Halls</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-accent" />
                    <span>Safety Provisions</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Machinery Section */}
      <section
        id="capabilities"
        className="py-24 bg-gradient-to-r from-accent/5 to-muted/20"
      >
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
            Manufacturing Capabilities
          </h2>
          <div className="grid md:grid-cols-2 gap-8 stagger-animation">
            {machineryData.map((item, index) => (
              <Card
                key={index}
                className="card-hover border-2 hover:border-accent/50"
              >
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3 text-xl">
                    <item.icon className="w-8 h-8 text-accent animate-pulse-glow" />
                    <span>{item.category}</span>
                  </CardTitle>
                  <CardDescription className="text-base">
                    {item.brand}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Badge
                    variant="secondary"
                    className="text-xl px-6 py-3 bg-gradient-to-r from-accent to-accent/80 text-accent-foreground"
                  >
                    {item.count}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Factory Inside Views */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
            Factory Inside Views
          </h2>
          <div className="w-full max-w-6xl mx-auto animate-fade-in-scale">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Factory-Profile-8.jpg-8RzoqeuaTvdlHhQSrEqlsHvcf2PMiS.jpeg"
              alt="Factory Inside Views"
              className="w-full rounded-2xl shadow-2xl hover-lift"
            />
          </div>
        </div>
      </section>

      {/* Customers Section */}
      <section
        id="customers"
        className="py-24 bg-gradient-to-r from-muted/20 to-accent/5"
      >
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
            Our International Customers
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 stagger-animation">
            {customers.map((customer, index) => (
              <Card
                key={index}
                className="text-center card-hover border-2 hover:border-accent/50"
              >
                <CardContent className="p-6">
                  <h3 className="font-bold text-foreground text-lg mb-2">
                    {customer.name}
                  </h3>
                  <Badge variant="outline" className="text-muted-foreground">
                    {customer.country}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
            Contact Information
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="card-hover border-2 hover:border-accent/50">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center space-x-3">
                  <MapPin className="w-8 h-8 text-accent animate-pulse-glow" />
                  <span>Factory Address</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-accent mt-1" />
                  <div>
                    <p className="font-semibold text-lg">Production Unit</p>
                    <p className="text-muted-foreground">
                      Shiacchar, Kutubpur,
                      <br />
                      Fatullah, Narayanganj-1420, Bangladesh
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Mail className="w-6 h-6 text-accent" />
                  <span className="text-lg">munasaajdesign@gmail.com</span>
                </div>
                <div className="flex items-center space-x-4">
                  <Globe className="w-6 h-6 text-accent" />
                  <span className="text-lg">www.munasaajdesign.com</span>
                </div>
              </CardContent>
            </Card>

            <Card className="card-hover border-2 hover:border-accent/50">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center space-x-3">
                  <Users className="w-8 h-8 text-accent animate-pulse-glow" />
                  <span>Key Contacts</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="p-4 bg-gradient-to-br from-accent/10 to-accent/5 rounded-xl">
                  <h4 className="font-bold text-foreground text-lg">
                    Md. Nannu Mia
                  </h4>
                  <p className="text-muted-foreground mb-3">
                    Managing Director
                  </p>
                  <div className="flex items-center space-x-3 mb-2">
                    <Phone className="w-5 h-5 text-accent" />
                    <span>+8801922695449</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-accent" />
                    <span className="text-sm">
                      managingdirector@munasaajdesign.com
                    </span>
                  </div>
                </div>

                <Separator />

                <div className="p-4 bg-gradient-to-br from-accent/10 to-accent/5 rounded-xl">
                  <h4 className="font-bold text-foreground text-lg">
                    Md. Shahin Mia
                  </h4>
                  <p className="text-muted-foreground mb-3">Director</p>
                  <div className="flex items-center space-x-3 mb-2">
                    <Phone className="w-5 h-5 text-accent" />
                    <span>+8801746753871</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-accent" />
                    <span className="text-sm">director@munasaajdesign.com</span>
                  </div>
                </div>

                <Separator />

                <div className="p-4 bg-gradient-to-br from-accent/10 to-accent/5 rounded-xl">
                  <h4 className="font-bold text-foreground text-lg">
                    Kabir Ahammad
                  </h4>
                  <p className="text-muted-foreground mb-3">
                    Merchandiser Manager
                  </p>
                  <div className="flex items-center space-x-3 mb-2">
                    <Phone className="w-5 h-5 text-accent" />
                    <span>01932833257</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-accent" />
                    <span className="text-sm">munasaajdesign@gmail.com</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Bank Details */}
      <section className="py-20 bg-gradient-to-r from-accent/5 to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card className="card-hover border-2 hover:border-accent/50 text-center">
              <CardHeader>
                <CardTitle className="text-3xl gradient-text">
                  Banking Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-lg">
                <p className="font-bold text-xl">ISLAMI BANK BANGLADESH LTD.</p>
                <p className="text-muted-foreground">
                  NARAYANGONJ BRANCH, B.B. ROAD,
                  <br />
                  NARAYANGONJ, BANGLADESH
                </p>
                <Badge variant="secondary" className="text-lg px-6 py-2">
                  <span className="font-semibold">SWIFT:</span> IBBLBDDH108
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-4 mb-6 animate-bounce-in">
              <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center animate-pulse-glow">
                <Factory className="w-7 h-7 text-accent-foreground" />
              </div>
              <h3 className="text-2xl font-bold">MUNA SAAJ DESIGN</h3>
            </div>
            <p className="text-primary-foreground/90 mb-6 text-lg">
              100% Export Oriented Garments Manufacturing Excellence
            </p>
            <p className="text-primary-foreground/70">
              © 2024 Muna Saaj Design. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
