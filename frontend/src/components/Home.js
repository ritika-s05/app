import React, { useState, useEffect } from 'react';
import { mockData } from '../data/mock';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from '../hooks/use-toast';
import { 
  Mail, 
  MapPin, 
  Linkedin, 
  Github, 
  ExternalLink,
  Download,
  Calendar,
  Award,
  BookOpen,
  Code,
  Database,
  Brain,
  BarChart3,
  Users,
  Sparkles,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

const Home = () => {
  const { toast } = useToast();
  const [activeSection, setActiveSection] = useState('hero');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  });

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'publications', label: 'Publications' },
    { id: 'contact', label: 'Contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100;

      sections.forEach((section, index) => {
        if (section) {
          const { offsetTop, offsetHeight } = section;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(navItems[index].id);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });
    setContactForm({ name: '', email: '', message: '' });
  };

  const downloadResume = () => {
    toast({
      title: "Resume Downloaded",
      description: "Resume has been downloaded successfully.",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-md border-b border-pink-600/20 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-16">
            <div 
              className="text-2xl font-bold text-pink-300 cursor-pointer hover:text-pink-200 transition-colors"
              onClick={() => scrollToSection('hero')}
            >
              RS
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`transition-colors hover:text-pink-300 ${
                    activeSection === item.id ? 'text-pink-300' : 'text-gray-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden bg-black/95 border-t border-pink-600/20">
              <div className="py-4 space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`block w-full text-left px-4 py-2 transition-colors hover:text-pink-300 ${
                      activeSection === item.id ? 'text-pink-300' : 'text-gray-300'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-600/10 to-orange-500/10"></div>
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <div className="mb-8 animate-fade-in">
            <img
              src={mockData.personal.image}
              alt={mockData.personal.name}
              className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-pink-300 shadow-2xl shadow-pink-600/20 hover:scale-105 transition-transform duration-300"
            />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
            <span className="text-white">{mockData.personal.name.split(' ')[0]}</span>{' '}
            <span className="text-white">{mockData.personal.name.split(' ')[1]}</span>
          </h1>
          
          <h2 className="text-2xl md:text-4xl text-gray-300 mb-4 animate-slide-up-delay">
            {mockData.personal.title}
          </h2>
          
          <p className="text-xl text-pink-200 mb-8 animate-slide-up-delay-2">
            {mockData.personal.tagline}
          </p>
          
          <p className="text-lg text-gray-400 mb-12 max-w-3xl mx-auto animate-slide-up-delay-3">
            {mockData.personal.description}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up-delay-4">
            <Button 
              onClick={() => scrollToSection('projects')}
              className="bg-gradient-to-r from-pink-700 to-orange-600 hover:from-pink-800 hover:to-orange-700 text-white px-8 py-3 text-lg transform hover:scale-105 transition-all duration-300 shadow-lg shadow-pink-600/25"
            >
              View My Work
              <ChevronRight className="ml-2" size={20} />
            </Button>
            <Button
              onClick={downloadResume}
              variant="outline"
              className="border-pink-300 text-pink-300 hover:bg-pink-300 hover:text-black px-8 py-3 text-lg transform hover:scale-105 transition-all duration-300"
            >
              <Download className="mr-2" size={20} />
              Download Resume
            </Button>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-pink-600/20 rounded-full blur-xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-orange-500/20 rounded-full blur-xl animate-float-delay"></div>
        <div className="absolute top-1/2 right-20 w-16 h-16 bg-pink-500/30 rounded-full blur-lg animate-float"></div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">
            About <span className="text-pink-300">Me</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex space-x-2">
                  <Brain className="text-pink-300" size={24} />
                  <BarChart3 className="text-orange-400" size={24} />
                  <Code className="text-pink-300" size={24} />
                </div>
                <h3 className="text-2xl font-semibold">AI & Data Specialist</h3>
              </div>
              
              <p className="text-gray-300 text-lg leading-relaxed">
                Currently pursuing Master's in Information Systems at CSULB, I specialize in transforming complex data into actionable insights through advanced AI and machine learning techniques.
              </p>
              
              <p className="text-gray-300 text-lg leading-relaxed">
                As a recent graduate with hands-on experience across financial services, product analytics, and AI research, I've developed expertise in building scalable data solutions that drive business impact through innovative technology applications.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="text-center p-4 bg-gray-900/50 rounded-lg border border-pink-600/20 hover:border-pink-600/40 transition-colors">
                  <div className="text-3xl font-bold text-pink-300">New</div>
                  <div className="text-gray-400">Graduate</div>
                </div>
                <div className="text-center p-4 bg-gray-900/50 rounded-lg border border-orange-500/20 hover:border-orange-500/40 transition-colors">
                  <div className="text-3xl font-bold text-orange-400">7+</div>
                  <div className="text-gray-400">Major Projects</div>
                </div>
                <div className="text-center p-4 bg-gray-900/50 rounded-lg border border-pink-600/20 hover:border-pink-600/40 transition-colors">
                  <div className="text-3xl font-bold text-pink-300">2</div>
                  <div className="text-gray-400">IEEE Publications</div>
                </div>
                <div className="text-center p-4 bg-gray-900/50 rounded-lg border border-orange-500/20 hover:border-orange-500/40 transition-colors">
                  <div className="text-3xl font-bold text-orange-400">90%+</div>
                  <div className="text-gray-400">Model Accuracy</div>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold mb-6">Education</h3>
              {mockData.education.map((edu, index) => (
                <Card key={index} className="bg-gray-900/50 border-gray-700 hover:border-pink-600/50 transition-colors">
                  <CardContent className="p-6">
                    <h4 className="text-xl font-semibold text-pink-300 mb-2">{edu.degree}</h4>
                    <p className="text-gray-300 mb-2">{edu.institution}</p>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-gray-400">{edu.duration}</span>
                      <Badge variant="outline" className="border-pink-400 text-pink-400">
                        GPA: {edu.gpa}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.slice(0, 3).map((course, i) => (
                        <Badge key={i} variant="secondary" className="bg-gray-800 text-gray-300">
                          {course}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              {/* Personal Interests moved to after testimonials */}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">
            Professional <span className="text-pink-300">Experience</span>
          </h2>
          
          <div className="space-y-8">
            {mockData.experience.map((exp, index) => (
              <Card key={exp.id} className="bg-gray-900/50 border-gray-700 hover:border-pink-600/50 transition-all duration-300 hover:transform hover:scale-[1.02] hover:shadow-lg hover:shadow-pink-500/10">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">{exp.title}</h3>
                      <p className="text-xl text-pink-300 mb-1">{exp.company}</p>
                      <div className="flex items-center text-gray-400">
                        <MapPin size={16} className="mr-2" />
                        {exp.location}
                      </div>
                    </div>
                    <div className="mt-4 md:mt-0 text-right">
                      <Badge className="bg-pink-700/20 text-pink-200 mb-2">
                        {exp.type}
                      </Badge>
                      <p className="text-gray-400">{exp.duration}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    {exp.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-start">
                        <ChevronRight className="text-pink-300 mt-1 mr-3 flex-shrink-0" size={16} />
                        <p className="text-gray-300">{achievement}</p>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, i) => (
                      <Badge key={i} variant="outline" className="border-orange-400 text-orange-300">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">
            Featured <span className="text-pink-300">Projects</span>
          </h2>
          
          <Tabs defaultValue="all" className="mb-8">
            <TabsList className="grid grid-cols-4 w-full max-w-md mx-auto bg-gray-900/50">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="AI/ML">AI/ML</TabsTrigger>
              <TabsTrigger value="Analytics">Analytics</TabsTrigger>
              <TabsTrigger value="Visualization">Visualization</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {mockData.projects.map((project) => (
                  <Card key={project.id} className="bg-gray-900/50 border-gray-700 hover:border-pink-600/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg hover:shadow-pink-500/10 group">
                    <div className="relative overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                      <Badge className={`absolute top-4 right-4 ${project.featured ? 'bg-pink-600' : 'bg-gray-600'}`}>
                        {project.category}
                      </Badge>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-pink-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-gray-300 mb-4 line-clamp-3">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.slice(0, 3).map((tech, i) => (
                          <Badge key={i} variant="secondary" className="bg-gray-800 text-gray-300 text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex justify-between">
                        <Button variant="ghost" size="sm" className="text-pink-300 hover:text-pink-200">
                          <Github className="mr-2" size={16} />
                          Code
                        </Button>
                        <Button variant="ghost" size="sm" className="text-orange-400 hover:text-orange-300">
                          <ExternalLink className="mr-2" size={16} />
                          Demo
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="AI/ML">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {mockData.projects.filter(project => project.category === "AI/ML" || project.category === "AI/NLP").map((project) => (
                  <Card key={project.id} className="bg-gray-900/50 border-gray-700 hover:border-pink-600/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg hover:shadow-pink-500/10 group">
                    <div className="relative overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                      <Badge className={`absolute top-4 right-4 ${project.featured ? 'bg-pink-600' : 'bg-gray-600'}`}>
                        {project.category}
                      </Badge>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-pink-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-gray-300 mb-4 line-clamp-3">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.slice(0, 3).map((tech, i) => (
                          <Badge key={i} variant="secondary" className="bg-gray-800 text-gray-300 text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex justify-between">
                        <Button variant="ghost" size="sm" className="text-pink-300 hover:text-pink-200">
                          <Github className="mr-2" size={16} />
                          Code
                        </Button>
                        <Button variant="ghost" size="sm" className="text-orange-400 hover:text-orange-300">
                          <ExternalLink className="mr-2" size={16} />
                          Demo
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="Analytics">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {mockData.projects.filter(project => project.category === "ML/Analytics" || project.category === "Business Analytics" || project.category === "IoT/Analytics").map((project) => (
                  <Card key={project.id} className="bg-gray-900/50 border-gray-700 hover:border-pink-600/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg hover:shadow-pink-500/10 group">
                    <div className="relative overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                      <Badge className={`absolute top-4 right-4 ${project.featured ? 'bg-pink-600' : 'bg-gray-600'}`}>
                        {project.category}
                      </Badge>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-pink-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-gray-300 mb-4 line-clamp-3">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.slice(0, 3).map((tech, i) => (
                          <Badge key={i} variant="secondary" className="bg-gray-800 text-gray-300 text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex justify-between">
                        <Button variant="ghost" size="sm" className="text-pink-300 hover:text-pink-200">
                          <Github className="mr-2" size={16} />
                          Code
                        </Button>
                        <Button variant="ghost" size="sm" className="text-orange-400 hover:text-orange-300">
                          <ExternalLink className="mr-2" size={16} />
                          Demo
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="Visualization">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {mockData.projects.filter(project => project.category === "Data Visualization").map((project) => (
                  <Card key={project.id} className="bg-gray-900/50 border-gray-700 hover:border-pink-600/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg hover:shadow-pink-500/10 group">
                    <div className="relative overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                      <Badge className={`absolute top-4 right-4 ${project.featured ? 'bg-pink-600' : 'bg-gray-600'}`}>
                        {project.category}
                      </Badge>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-pink-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-gray-300 mb-4 line-clamp-3">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.slice(0, 3).map((tech, i) => (
                          <Badge key={i} variant="secondary" className="bg-gray-800 text-gray-300 text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex justify-between">
                        <Button variant="ghost" size="sm" className="text-pink-300 hover:text-pink-200">
                          <Github className="mr-2" size={16} />
                          Code
                        </Button>
                        <Button variant="ghost" size="sm" className="text-orange-400 hover:text-orange-300">
                          <ExternalLink className="mr-2" size={16} />
                          Demo
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">
            Skills & <span className="text-pink-300">Expertise</span>
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(mockData.skills).map(([category, data], index) => (
              <Card key={category} className="bg-gray-900/50 border-gray-700 hover:border-pink-600/50 transition-colors hover:shadow-lg hover:shadow-pink-500/10">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-4">{category}</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Proficiency</span>
                      <span className="text-pink-300 font-semibold">{data.level}%</span>
                    </div>
                    <Progress value={data.level} className="h-2" />
                    <div className="flex flex-wrap gap-2 mt-4">
                      {data.items.map((item, i) => (
                        <Badge key={i} variant="outline" className="border-pink-300 text-pink-200 text-xs">
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Publications & Achievements */}
      <section id="publications" className="py-20 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">
            Publications & <span className="text-pink-300">Achievements</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-2xl font-semibold mb-6 flex items-center">
                <BookOpen className="text-pink-400 mr-3" />
                Publications
              </h3>
              {mockData.publications.map((pub, index) => (
                <Card key={index} className="bg-gray-900/50 border-gray-700 hover:border-pink-600/50 transition-colors mb-4">
                  <CardContent className="p-6">
                    <h4 className="text-lg font-semibold text-pink-300 mb-2">{pub.title}</h4>
                    <p className="text-gray-300 mb-2">{pub.journal}</p>
                    <p className="text-gray-400 text-sm mb-3">{pub.date}</p>
                    <p className="text-gray-300 text-sm">{pub.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold mb-6 flex items-center">
                <Award className="text-orange-400 mr-3" />
                Achievements
              </h3>
              {mockData.achievements.map((achievement, index) => (
                <Card key={index} className="bg-gray-900/50 border-gray-700 hover:border-orange-500/50 transition-colors mb-4">
                  <CardContent className="p-6">
                    <h4 className="text-lg font-semibold text-orange-400 mb-2">{achievement.title}</h4>
                    <p className="text-gray-300 mb-2">{achievement.organization}</p>
                    <p className="text-gray-400 text-sm mb-3">{achievement.date}</p>
                    <p className="text-gray-300 text-sm">{achievement.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          {/* Testimonials */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 flex items-center justify-center">
              <Users className="text-pink-300 mr-3" />
              Testimonials
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {mockData.testimonials.map((testimonial, index) => (
                <Card key={index} className="bg-gray-900/50 border-gray-700">
                  <CardContent className="p-6">
                    <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                    <div className="flex items-center">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full mr-4"
                      />
                      <div>
                        <p className="font-semibold text-white">{testimonial.name}</p>
                        <p className="text-gray-400 text-sm">{testimonial.role}</p>
                        <p className="text-pink-300 text-sm">{testimonial.company}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          {/* Personal Interests Section */}
          <div className="mt-16">
            <h3 className="text-2xl font-semibold mb-8 flex items-center justify-center">
              <Sparkles className="text-pink-300 mr-3" />
              Personal Interests & Hobbies
            </h3>
            <div className="flex flex-wrap gap-4 justify-center max-w-4xl mx-auto">
              {mockData.interests.map((interest, index) => (
                <Badge key={index} className="bg-pink-600/20 text-pink-300 hover:bg-pink-600/30 transition-colors px-4 py-2 text-base">
                  <Sparkles className="mr-2" size={16} />
                  {interest}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">
            Get In <span className="text-pink-300">Touch</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold mb-6">Let's Connect</h3>
              <p className="text-gray-300 text-lg mb-8">
                I'm always interested in discussing new opportunities, innovative projects, 
                or collaborating on AI and data science initiatives.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail className="text-pink-300 mr-4" size={20} />
                  <span className="text-gray-300">{mockData.personal.email}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="text-pink-300 mr-4" size={20} />
                  <span className="text-gray-300">{mockData.personal.location}</span>
                </div>
                <div className="flex items-center">
                  <Linkedin className="text-pink-300 mr-4" size={20} />
                  <a href={mockData.personal.linkedin} className="text-gray-300 hover:text-pink-300 transition-colors">
                    LinkedIn Profile
                  </a>
                </div>
                <div className="flex items-center">
                  <Github className="text-pink-300 mr-4" size={20} />
                  <a href={mockData.personal.github} className="text-gray-300 hover:text-pink-300 transition-colors">
                    GitHub Profile
                  </a>
                </div>
              </div>
            </div>
            
            <Card className="bg-gray-900/50 border-gray-700">
              <CardContent className="p-6">
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <label className="text-gray-300 mb-2 block">Name</label>
                    <Input
                      value={contactForm.name}
                      onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                      className="bg-gray-800 border-gray-600 text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-gray-300 mb-2 block">Email</label>
                    <Input
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                      className="bg-gray-800 border-gray-600 text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-gray-300 mb-2 block">Message</label>
                    <Textarea
                      value={contactForm.message}
                      onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                      rows={4}
                      className="bg-gray-800 border-gray-600 text-white"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-pink-600 to-orange-600 hover:from-pink-700 hover:to-orange-700 text-white shadow-lg shadow-pink-500/25"
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-8 border-t border-pink-600/20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gray-400">
            © 2024 {mockData.personal.name}. Transforming data into intelligent solutions.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Built with React, FastAPI & MongoDB
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;