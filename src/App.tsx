import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Settings, 
  Trash2, 
  Plus, 
  Edit, 
  Save, 
  Check, 
  X, 
  CreditCard, 
  Menu, 
  ChevronRight, 
  Smartphone, 
  Briefcase, 
  BarChart2, 
  Package, 
  MessageSquare, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Mail, 
  Phone, 
  MapPin, 
  LogOut, 
  Search,
  CheckCircle2,
  Globe,
  Cloud,
  ExternalLink,
  Rocket,
  Zap,
  ArrowRight,
  ArrowLeft,
  Star,
  Clock,
  Award,
  AlertTriangle,
  ListChecks
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RePieChart, Pie, Cell } from 'recharts';

// Tipagens
interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  features: string[];
}

interface CartItem {
  product: Product;
  quantity: number;
}

interface Order {
  id: string;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  items: CartItem[];
  total: number;
  status: 'Pendente' | 'Pago' | 'Entregue';
  paymentMethod: string;
  date: string;
}

interface PhoneNumber {
  id: string;
  label: string;
  number: string;
}

interface CompanySettings {
  companyName: string;
  email: string;
  address: string;
  phones: PhoneNumber[];
  payments: {
    pix: { active: boolean; key: string };
    creditCard: { active: boolean; installments: number; interestRate: number };
    debitCard: { active: boolean };
  };
  theme: {
    logo: string;
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
  };
}

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Site Institucional Premium",
    price: 1500.00,
    category: "Sites",
    description: "Site completo, responsivo e otimizado para SEO para sua empresa.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    features: ["Até 5 páginas", "Blog integrado", "Formulário de contato", "Otimizado para mobile"]
  },
  {
    id: 2,
    name: "E-commerce Completo",
    price: 3500.00,
    category: "Sites",
    description: "Loja virtual profissional com gestão de estoque e pagamentos.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    features: ["Gestão de produtos", "Checkout transparente", "Cálculo de frete", "Painel admin"]
  },
  {
    id: 3,
    name: "Landing Page de Alta Conversão",
    price: 800.00,
    category: "Sites",
    description: "Página única focada em vender um produto ou serviço específico.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    features: ["Copywriting persuasivo", "Design focado em leads", "A/B Testing pronto", "Ultra rápida"]
  },
  {
    id: 4,
    name: "Ebook: Guia do Tráfego Pago",
    price: 47.90,
    category: "Produtos Digitais",
    description: "Aprenda a anunciar no Google e Meta ads do zero.",
    image: "https://images.unsplash.com/photo-1499750382078-12c24207561b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    features: ["PDF com 150 páginas", "Vídeos bônus", "Planilhas de métricas"]
  },
  {
    id: 5,
    name: "Pack de Templates Canva Business",
    price: 97.00,
    category: "Produtos Digitais",
    description: "Mais de 500 templates profissionais editáveis para redes sociais.",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    features: ["Acesso vitalício", "Atualizações gratuitas", "Organizado por nicho"]
  },
  {
    id: 6,
    name: "Automação de WhatsApp (Bot)",
    price: 197.00,
    category: "Produtos Digitais",
    description: "Script e bot para atendimento automático 24/7.",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    features: ["Fácil instalação", "Menu de opções", "Disparos em massa"]
  }
];

const mockOrders: Order[] = [
  {
    id: "ORD-7821",
    customer: { name: "João Silva", email: "joao@email.com", phone: "41999999999" },
    items: [{ product: initialProducts[0], quantity: 1 }],
    total: 1500.00,
    status: "Pago",
    paymentMethod: "Cartão de Crédito",
    date: "2026-02-15"
  },
  {
    id: "ORD-7822",
    customer: { name: "Maria Santos", email: "maria@email.com", phone: "41988888888" },
    items: [{ product: initialProducts[3], quantity: 1 }],
    total: 47.90,
    status: "Entregue",
    paymentMethod: "PIX",
    date: "2026-02-14"
  }
];

const salesData = [
  { name: 'Jan', vendas: 4000 },
  { name: 'Fev', vendas: 3000 },
  { name: 'Mar', vendas: 5000 },
  { name: 'Abr', vendas: 2780 },
  { name: 'Mai', vendas: 1890 },
  { name: 'Jun', vendas: 2390 },
  { name: 'Jul', vendas: 3490 },
];

const categoryData = [
  { name: 'Sites', value: 70 },
  { name: 'Produtos Digitais', value: 30 },
];

const COLORS = ['#06b6d4', '#3b82f6'];

export default function App() {
  // Estado de Configurações Dinâmicas (o que o usuário pediu para editar)
  const [settings, setSettings] = useState<CompanySettings>({
    companyName: "TechStore Pro",
    email: "contato@techstorepro.com",
    address: "Curitiba, PR",
    phones: [
      { id: '1', label: "Vendas e Orçamentos", number: "41995236882" },
      { id: '2', label: "Suporte Técnico", number: "41995236882" }
    ],
    payments: {
      pix: { active: true, key: "pix@techstorepro.com" },
      creditCard: { active: true, installments: 12, interestRate: 2.99 },
      debitCard: { active: true }
    },
    theme: {
      logo: "",
      primaryColor: "#06b6d4",
      secondaryColor: "#3b82f6",
      accentColor: "#8b5cf6"
    }
  });

  // Outros Estados
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [view, setView] = useState<'store' | 'admin' | 'checkout' | 'order-success' | 'hosting'>('store');
const [currentHostingStep, setCurrentHostingStep] = useState(0);
  const [adminTab, setAdminTab] = useState<'dashboard' | 'products' | 'orders' | 'settings'>('dashboard');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('Todos');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Estados do Formulário Admin de Configurações
  const [editSettings, setEditSettings] = useState<CompanySettings>({ ...settings });
  const [newPhone, setNewPhone] = useState({ label: '', number: '' });

  // Estados do Checkout
  const [checkoutData, setCheckoutData] = useState({
    name: '',
    email: '',
    phone: '',
    paymentMethod: 'pix'
  });
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);

  // Estados para edição/criação de produtos no Admin
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [newProduct, setNewProduct] = useState<Omit<Product, 'id'>>({
    name: '',
    price: 0,
    category: 'Sites',
    description: '',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
    features: []
  });

  const cartTotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  // Função para abrir o WhatsApp
  const openWhatsApp = (msg: string, number?: string) => {
    const targetPhone = number || (settings.phones.length > 0 ? settings.phones[0].number : "41995236882");
    window.open(`https://wa.me/55${targetPhone.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  // Funções do Carrinho
  const addToCart = (product: Product) => {
    setCart(prev => {
      const exists = prev.find(item => item.product.id === product.id);
      if (exists) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };



  // Orçamento via Whatsapp
  const handleBudgetWhatsApp = () => {
    let msg = `Olá, gostaria de fazer um orçamento para os seguintes produtos da ${settings.companyName}:\n\n`;
    cart.forEach(item => {
      msg += `- ${item.product.name} (Qtde: ${item.quantity})\n`;
    });
    msg += `\nTotal estimado: R$ ${cartTotal.toFixed(2)}`;
    openWhatsApp(msg);
  };

  // Finalizar Compra
  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = `ORD-${Math.floor(Math.random() * 9000) + 1000}`;
    const newOrder: Order = {
      id: orderId,
      customer: {
        name: checkoutData.name,
        email: checkoutData.email,
        phone: checkoutData.phone
      },
      items: [...cart],
      total: cartTotal,
      status: 'Pendente',
      paymentMethod: checkoutData.paymentMethod === 'pix' ? 'PIX' : checkoutData.paymentMethod === 'credit' ? 'Cartão de Crédito' : 'Cartão de Débito',
      date: new Date().toISOString().split('T')[0]
    };

    setOrders([newOrder, ...orders]);
    setCurrentOrder(newOrder);
    setCart([]);
    setView('order-success');
  };

  // Funções de Gerenciamento de Produtos
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      setProducts(products.map(p => p.id === editingProduct.id ? editingProduct : p));
      setEditingProduct(null);
    } else {
      const productToAdd = {
        ...newProduct,
        id: Math.max(...products.map(p => p.id)) + 1,
        features: typeof newProduct.features === 'string' ? (newProduct.features as string).split(',').map(f => f.trim()) : newProduct.features
      };
      setProducts([...products, productToAdd]);
      setNewProduct({
        name: '',
        price: 0,
        category: 'Sites',
        description: '',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
        features: []
      });
    }
  };

  const deleteProduct = (id: number) => {
    setProducts(products.filter(p => p.id !== id));
  };

  // Funções de Gerenciamento das Configurações da Empresa
  const saveCompanySettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSettings(editSettings);
    alert('Configurações salvas com sucesso!');
  };

  const addPhoneNumber = () => {
    if (!newPhone.label || !newPhone.number) return;
    const phoneObj: PhoneNumber = {
      id: Math.random().toString(36).substr(2, 9),
      label: newPhone.label,
      number: newPhone.number
    };
    setEditSettings({
      ...editSettings,
      phones: [...editSettings.phones, phoneObj]
    });
    setNewPhone({ label: '', number: '' });
  };

  const deletePhoneNumber = (id: string) => {
    setEditSettings({
      ...editSettings,
      phones: editSettings.phones.filter(p => p.id !== id)
    });
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'Todos' || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
      <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
        {/* HEADER */}
        {view !== 'admin' && (
          <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
              <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setView('store')}>
                {settings.theme.logo ? (
                  <img 
                    src={settings.theme.logo} 
                    alt="Logo" 
                    className="h-8 w-auto rounded-lg"
                  />
                ) : (
                  <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-2 rounded-lg">
                    <ShoppingBag className="w-6 h-6 text-white" />
                  </div>
                )}
                <span 
                  className="font-bold font-sans tracking-tight text-xl"
                  style={{
                    background: `linear-gradient(to right, ${settings.theme.primaryColor}, ${settings.theme.secondaryColor})`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  {settings.companyName}
                </span>
              </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-8">
              <button onClick={() => setView('store')} className="text-slate-300 hover:text-cyan-400 font-medium transition-colors" style={{ color: settings.theme.primaryColor }}>Produtos</button>
              <button onClick={() => openWhatsApp("Olá! Quero tirar algumas dúvidas sobre seus serviços.")} className="text-slate-300 hover:text-cyan-400 font-medium transition-colors" style={{ color: settings.theme.primaryColor }}>Contato</button>
              <button onClick={() => setView('hosting')} className="text-slate-300 hover:text-cyan-400 font-medium transition-colors flex items-center space-x-1" style={{ color: settings.theme.primaryColor }}>
                <Cloud className="w-4 h-4" />
                <span>Hospedar</span>
              </button>
              <button onClick={() => { setView('admin'); setEditSettings({...settings}); }} className="flex items-center space-x-1 text-slate-300 hover:text-cyan-400 font-medium transition-colors" style={{ color: settings.theme.primaryColor }}>
                <Settings className="w-4 h-4" />
                <span>Admin</span>
              </button>
            </nav>

            <div className="flex items-center space-x-4">
              {/* Carrinho flutuante */}
              <div className="relative group cursor-pointer">
                <div className="bg-slate-800 p-2.5 rounded-full hover:bg-slate-700 transition-colors">
                  <ShoppingBag className="w-6 h-6" style={{ color: settings.theme.primaryColor }} />
                  {cart.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {cart.reduce((a, b) => a + b.quantity, 0)}
                    </span>
                  )}
                </div>
                
                {/* Carrinho Dropdown */}
                <div className="absolute right-0 mt-2 w-80 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 p-4">
                  <h3 className="font-semibold text-lg border-b border-slate-700 pb-2 mb-2 text-white">Seu Carrinho</h3>
                  {cart.length === 0 ? (
                    <p className="text-slate-400 text-sm py-4 text-center">O carrinho está vazio.</p>
                  ) : (
                    <>
                      <div className="max-h-60 overflow-y-auto space-y-3">
                        {cart.map(item => (
                          <div key={item.product.id} className="flex justify-between items-center text-sm">
                            <div className="truncate pr-2">
                              <p className="font-medium text-white truncate">{item.product.name}</p>
                              <p className="text-xs text-slate-400">{item.quantity}x R$ {item.product.price.toFixed(2)}</p>
                            </div>
                            <button onClick={() => removeFromCart(item.product.id)} className="text-red-400 hover:text-red-300">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-slate-700 pt-2 mt-2">
                        <div className="flex justify-between font-semibold mb-3 text-white">
                          <span>Total:</span>
                          <span className="text-cyan-400">R$ {cartTotal.toFixed(2)}</span>
                        </div>
                        <div className="space-y-2">
                          <button onClick={() => setView('checkout')} className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-2 rounded-lg font-medium hover:from-cyan-400 hover:to-blue-500 transition-all flex justify-center items-center">
                            Comprar Agora
                          </button>
                          <button onClick={handleBudgetWhatsApp} className="w-full bg-emerald-600 text-white py-2 rounded-lg font-medium hover:bg-emerald-500 transition-all flex justify-center items-center space-x-1">
                            <span>Orçamento via Whatsapp</span>
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Menu Mobile */}
              <button className="md:hidden bg-slate-800 p-2.5 rounded-full" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                <Menu className="w-6 h-6 text-slate-200" />
              </button>
            </div>
          </div>

          {/* Nav Mobile dropdown */}
          {isMobileMenuOpen && (
            <div className="md:hidden bg-slate-800 border-b border-slate-700 p-4 space-y-3">
              <button onClick={() => { setView('store'); setIsMobileMenuOpen(false); }} className="block w-full text-left p-2 text-slate-300 hover:bg-slate-700 rounded">Produtos</button>
              <button onClick={() => { openWhatsApp("Olá! Quero tirar dúvidas."); setIsMobileMenuOpen(false); }} className="block w-full text-left p-2 text-slate-300 hover:bg-slate-700 rounded">Contato</button>
              <button onClick={() => { setView('hosting'); setIsMobileMenuOpen(false); }} className="block w-full text-left p-2 text-slate-300 hover:bg-slate-700 rounded flex items-center space-x-2">
                <Cloud className="w-4 h-4" />
                <span>Como Hospedar Grátis</span>
              </button>
              <button onClick={() => { setView('admin'); setIsMobileMenuOpen(false); setEditSettings({...settings}); }} className="block w-full text-left p-2 text-slate-300 hover:bg-slate-700 rounded flex items-center space-x-2">
                <Settings className="w-4 h-4" />
                <span>Admin</span>
              </button>
            </div>
          )}
        </header>
      )}

      {/* VIEW: LOJA (CATÁLOGO) */}
      {view === 'store' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Hero */}
          <div className="text-center mb-12 py-10 rounded-3xl bg-gradient-to-br from-slate-800/50 to-cyan-900/20 border border-slate-800 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-500/10 via-slate-900/0 to-slate-900/0"></div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-white">
              Sua Presença <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Digital Premium</span>
            </h1>
            <p className="text-slate-300 max-w-2xl mx-auto mb-8">
              Compre sites prontos e customizados e infoprodutos que impulsionarão o seu negócio para o próximo nível.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button onClick={() => setCategoryFilter('Sites')} className="bg-cyan-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:bg-cyan-400 transition-all flex items-center space-x-2">
                <Briefcase className="w-5 h-5" />
                <span>Criação de Sites</span>
              </button>
              <button onClick={() => setCategoryFilter('Produtos Digitais')} className="bg-slate-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-slate-600 transition-all flex items-center space-x-2">
                <Package className="w-5 h-5" />
                <span>Produtos Digitais</span>
              </button>
            </div>
          </div>

          {/* Filtros */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 space-y-4 md:space-y-0">
            <div className="flex space-x-2 overflow-x-auto pb-2 md:pb-0">
              {['Todos', 'Sites', 'Produtos Digitais'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    categoryFilter === cat ? 'bg-cyan-500 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-64">
              <input
                type="text"
                placeholder="Pesquisar produto..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
              <Search className="w-5 h-5 text-slate-400 absolute left-3 top-2.5" />
            </div>
          </div>

          {/* Grid de Produtos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => (
              <div key={product.id} className="bg-slate-800/50 backdrop-blur-sm border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-all group flex flex-col h-full">
                <div className="relative h-48 overflow-hidden bg-slate-700">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-3 left-3 bg-slate-900/80 text-xs px-2.5 py-1 rounded-full text-cyan-400 font-semibold border border-cyan-500/30">
                    {product.category}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-white mb-2">{product.name}</h3>
                  <p className="text-slate-400 text-sm mb-4 flex-grow">{product.description}</p>
                  
                  <ul className="text-xs text-slate-400 space-y-1.5 mb-5">
                    {product.features.slice(0, 3).map((f, i) => (
                      <li key={i} className="flex items-center space-x-1.5">
                        <Check className="w-3.5 h-3.5 text-cyan-500" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between mb-4 mt-auto">
                    <div>
                      <span className="text-xs text-slate-400">Por apenas</span>
                      <p className="text-2xl font-bold text-cyan-400">R$ {product.price.toFixed(2)}</p>
                    </div>
                    <button onClick={() => setSelectedProduct(product)} className="p-2.5 bg-slate-700 hover:bg-slate-600 rounded-xl transition-colors text-white">
                      <Search className="w-5 h-5" />
                    </button>
                  </div>

                  <button 
                    onClick={() => { addToCart(product); alert(`${product.name} adicionado ao carrinho!`); }} 
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:from-cyan-400 hover:to-blue-500 transition-all flex justify-center items-center space-x-2"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    <span>Adicionar ao Carrinho</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
      )}

      {/* MODAL DETALHES DO PRODUTO */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-slate-800 rounded-2xl border border-slate-700 w-full max-w-2xl overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 h-full">
              <div className="h-64 md:h-full relative">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
                <button onClick={() => setSelectedProduct(null)} className="absolute top-4 right-4 bg-slate-900/80 p-2 rounded-full text-white hover:bg-slate-700">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-8 flex flex-col justify-between">
                <div>
                  <span className="text-xs bg-cyan-500/20 text-cyan-400 px-2.5 py-1 rounded-full font-semibold mb-3 inline-block">
                    {selectedProduct.category}
                  </span>
                  <h2 className="text-2xl font-bold text-white mb-2">{selectedProduct.name}</h2>
                  <p className="text-slate-400 text-sm mb-4">{selectedProduct.description}</p>
                  
                  <h4 className="text-sm font-semibold text-white mb-2">O que está incluso:</h4>
                  <ul className="text-sm text-slate-400 space-y-2 mb-4">
                    {selectedProduct.features.map((f, i) => (
                      <li key={i} className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-cyan-400" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-xs text-slate-400">Investimento</span>
                      <p className="text-3xl font-extrabold text-cyan-400">R$ {selectedProduct.price.toFixed(2)}</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col space-y-2">
                    <button 
                      onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); alert(`${selectedProduct.name} adicionado!`); }} 
                      className="w-full bg-cyan-500 text-white py-3 rounded-xl font-semibold shadow-lg hover:bg-cyan-400 transition-all"
                    >
                      Adicionar ao Carrinho
                    </button>
                    <button 
                      onClick={() => { 
                        const budgetMsg = `Olá, tenho interesse no produto "${selectedProduct.name}" que custa R$ ${selectedProduct.price.toFixed(2)}. Gostaria de saber mais.`; 
                        openWhatsApp(budgetMsg); 
                      }} 
                      className="w-full bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-500 transition-all flex items-center justify-center space-x-2"
                    >
                      <MessageSquare className="w-5 h-5" />
                      <span>Fazer Orçamento WhatsApp</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW: CHECKOUT */}
      {view === 'checkout' && (
        <main className="max-w-3xl mx-auto px-4 py-12">
          <button onClick={() => setView('store')} className="flex items-center space-x-1 text-slate-400 hover:text-white mb-8 transition-colors">
            <ChevronRight className="w-5 h-5 transform rotate-180" />
            <span>Voltar à loja</span>
          </button>

          <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
            <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Finalizar Compra</h2>
              
              <form onSubmit={handleCheckout} className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4">Suas Informações</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-1">Nome Completo</label>
                      <input 
                        type="text" 
                        required 
                        value={checkoutData.name}
                        onChange={(e) => setCheckoutData({...checkoutData, name: e.target.value})}
                        className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        placeholder="Seu nome" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-1">E-mail</label>
                      <input 
                        type="email" 
                        required 
                        value={checkoutData.email}
                        onChange={(e) => setCheckoutData({...checkoutData, email: e.target.value})}
                        className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        placeholder="seu@email.com" 
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-slate-400 mb-1">Telefone (WhatsApp)</label>
                    <input 
                      type="tel" 
                      required 
                      value={checkoutData.phone}
                      onChange={(e) => setCheckoutData({...checkoutData, phone: e.target.value})}
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      placeholder="41999999999" 
                    />
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4">Forma de Pagamento</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {settings.payments.pix.active && (
                      <label className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition-all ${checkoutData.paymentMethod === 'pix' ? 'border-cyan-500 bg-cyan-500/10' : 'border-slate-700 bg-slate-700/50 hover:bg-slate-700'}`}>
                        <div className="flex items-center space-x-3">
                          <DollarSign className="w-6 h-6 text-cyan-400" />
                          <div>
                            <span className="block font-medium text-white">PIX</span>
                            <span className="text-xs text-slate-400">Aprovação instantânea</span>
                          </div>
                        </div>
                        <input type="radio" name="payment" value="pix" checked={checkoutData.paymentMethod === 'pix'} onChange={(e) => setCheckoutData({...checkoutData, paymentMethod: e.target.value})} className="hidden" />
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${checkoutData.paymentMethod === 'pix' ? 'border-cyan-500' : 'border-slate-500'}`}>
                          {checkoutData.paymentMethod === 'pix' && <div className="w-3 h-3 bg-cyan-500 rounded-full" />}
                        </div>
                      </label>
                    )}

                    {settings.payments.creditCard.active && (
                      <label className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition-all ${checkoutData.paymentMethod === 'credit' ? 'border-cyan-500 bg-cyan-500/10' : 'border-slate-700 bg-slate-700/50 hover:bg-slate-700'}`}>
                        <div className="flex items-center space-x-3">
                          <CreditCard className="w-6 h-6 text-cyan-400" />
                          <div>
                            <span className="block font-medium text-white">Cartão Crédito</span>
                            <span className="text-xs text-slate-400">Até {settings.payments.creditCard.installments}x</span>
                          </div>
                        </div>
                        <input type="radio" name="payment" value="credit" checked={checkoutData.paymentMethod === 'credit'} onChange={(e) => setCheckoutData({...checkoutData, paymentMethod: e.target.value})} className="hidden" />
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${checkoutData.paymentMethod === 'credit' ? 'border-cyan-500' : 'border-slate-500'}`}>
                          {checkoutData.paymentMethod === 'credit' && <div className="w-3 h-3 bg-cyan-500 rounded-full" />}
                        </div>
                      </label>
                    )}

                    {settings.payments.debitCard.active && (
                      <label className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition-all ${checkoutData.paymentMethod === 'debit' ? 'border-cyan-500 bg-cyan-500/10' : 'border-slate-700 bg-slate-700/50 hover:bg-slate-700'}`}>
                        <div className="flex items-center space-x-3">
                          <CreditCard className="w-6 h-6 text-cyan-400" />
                          <div>
                            <span className="block font-medium text-white">Cartão Débito</span>
                            <span className="text-xs text-slate-400">Rápido e seguro</span>
                          </div>
                        </div>
                        <input type="radio" name="payment" value="debit" checked={checkoutData.paymentMethod === 'debit'} onChange={(e) => setCheckoutData({...checkoutData, paymentMethod: e.target.value})} className="hidden" />
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${checkoutData.paymentMethod === 'debit' ? 'border-cyan-500' : 'border-slate-500'}`}>
                          {checkoutData.paymentMethod === 'debit' && <div className="w-3 h-3 bg-cyan-500 rounded-full" />}
                        </div>
                      </label>
                    )}
                  </div>
                </div>

                <div className="bg-slate-700/50 rounded-xl p-6 border border-slate-700">
                  <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4">Resumo do Pedido</h3>
                  <div className="space-y-3 mb-4 max-h-40 overflow-y-auto">
                    {cart.map(item => (
                      <div key={item.product.id} className="flex justify-between text-sm">
                        <span className="text-white">{item.quantity}x {item.product.name}</span>
                        <span className="text-slate-300">R$ {(item.product.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-slate-600 pt-3 flex justify-between items-center font-bold">
                    <span className="text-lg text-white">Total a pagar:</span>
                    <span className="text-2xl text-cyan-400">R$ {cartTotal.toFixed(2)}</span>
                  </div>
                </div>

                <button type="submit" className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:from-cyan-400 hover:to-blue-500 transition-all">
                  Efetuar Pagamento
                </button>
              </form>
            </div>
          </div>
        </main>
      )}

      {/* VIEW: SUCESSO DO PEDIDO (Gera link de Download) */}
      {view === 'order-success' && currentOrder && (
        <main className="max-w-xl mx-auto px-4 py-16 text-center">
          <div className="bg-slate-800 border border-slate-700 rounded-3xl p-8 shadow-2xl">
            <div className="flex justify-center mb-6">
              <div className="bg-emerald-500/20 p-4 rounded-full">
                <CheckCircle2 className="w-16 h-16 text-emerald-500" />
              </div>
            </div>
            <h2 className="text-3xl font-extrabold text-white mb-2">Pagamento Confirmado!</h2>
            <p className="text-slate-400 mb-6">Seu pedido foi processado e já está disponível para acesso.</p>

            <div className="bg-slate-700/50 border border-slate-700 rounded-xl p-5 mb-8 text-left">
              <h4 className="font-semibold text-white mb-3">Detalhes do Pedido #{currentOrder.id}</h4>
              <ul className="text-sm space-y-2 mb-4 text-slate-300">
                {currentOrder.items.map((item, index) => (
                  <li key={index} className="flex justify-between">
                    <span>{item.quantity}x {item.product.name}</span>
                    <span className="text-cyan-400">Acesso Digital</span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-slate-600 pt-3 flex justify-between font-bold text-white">
                <span>Total:</span>
                <span>R$ {currentOrder.total.toFixed(2)}</span>
              </div>
            </div>

            <div className="space-y-4">
              <a 
                href="https://example.com/seu-pdf-ou-acesso.zip" 
                target="_blank" 
                rel="noreferrer"
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:from-cyan-400 hover:to-blue-500 transition-all flex justify-center items-center space-x-2"
              >
                <span>Baixar Produto Digital / Acessar Link</span>
              </a>
              <button 
                onClick={() => {
                  const msg = `Olá, meu pagamento foi confirmado para o pedido ${currentOrder.id}. Gostaria de alinhar os detalhes da entrega.`;
                  openWhatsApp(msg);
                }}
                className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-500 transition-all flex justify-center items-center space-x-2"
              >
                <MessageSquare className="w-5 h-5" />
                <span>Combinar pelo WhatsApp</span>
              </button>
              <button onClick={() => setView('store')} className="w-full text-slate-400 hover:text-white transition-colors">
                Voltar à Loja
              </button>
            </div>
          </div>
        </main>
      )}

      {/* VIEW: ADMIN DASHBOARD */}
      {view === 'admin' && (
        <div className="min-h-screen bg-slate-900 flex flex-col md:flex-row">
          {/* Sidebar Admin */}
          <aside className="w-full md:w-64 bg-slate-800 md:min-h-screen border-r border-slate-700 flex flex-col">
            <div className="p-6 border-b border-slate-700 flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <Settings className="w-6 h-6 text-cyan-400" />
                <span className="font-bold text-xl text-white">Painel Admin</span>
              </div>
              <button onClick={() => setView('store')} className="md:hidden p-1.5 bg-slate-700 rounded-lg text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-grow p-4 space-y-2">
              <button onClick={() => setAdminTab('dashboard')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-all ${adminTab === 'dashboard' ? 'bg-cyan-500 text-white' : 'text-slate-400 hover:bg-slate-700 hover:text-white'}`}>
                <BarChart2 className="w-5 h-5" />
                <span>Métricas</span>
              </button>
              <button onClick={() => setAdminTab('products')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-all ${adminTab === 'products' ? 'bg-cyan-500 text-white' : 'text-slate-400 hover:bg-slate-700 hover:text-white'}`}>
                <Package className="w-5 h-5" />
                <span>Produtos</span>
              </button>
              <button onClick={() => setAdminTab('orders')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-all ${adminTab === 'orders' ? 'bg-cyan-500 text-white' : 'text-slate-400 hover:bg-slate-700 hover:text-white'}`}>
                <ShoppingBag className="w-5 h-5" />
                <span>Pedidos</span>
              </button>
              <button onClick={() => { setAdminTab('settings'); setEditSettings({...settings}); }} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-all ${adminTab === 'settings' ? 'bg-cyan-500 text-white' : 'text-slate-400 hover:bg-slate-700 hover:text-white'}`}>
                <Edit className="w-5 h-5" />
                <span>Configurar Site</span>
              </button>
            </nav>

            <div className="p-4 border-t border-slate-700">
              <button onClick={() => setView('store')} className="w-full flex items-center space-x-3 px-4 py-3 text-slate-400 hover:bg-slate-700 hover:text-white rounded-xl font-medium transition-all">
                <LogOut className="w-5 h-5" />
                <span>Sair do Admin</span>
              </button>
            </div>
          </aside>

          {/* Conteúdo do Admin */}
          <main className="flex-grow p-8 bg-slate-900 md:h-screen md:overflow-y-auto">
            {/* ADMIN TAB: DASHBOARD */}
            {adminTab === 'dashboard' && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-8">Estatísticas Gerais</h2>
                
                {/* Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-slate-400 font-medium">Faturamento Total</span>
                      <DollarSign className="w-6 h-6 text-cyan-400" />
                    </div>
                    <span className="text-3xl font-bold text-white">R$ 24.350,00</span>
                    <span className="block text-xs text-emerald-400 mt-2">+12% em relação ao mês anterior</span>
                  </div>
                  <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-slate-400 font-medium">Pedidos Pagos</span>
                      <ShoppingBag className="w-6 h-6 text-purple-400" />
                    </div>
                    <span className="text-3xl font-bold text-white">142</span>
                    <span className="block text-xs text-emerald-400 mt-2">+5 novos hoje</span>
                  </div>
                  <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-slate-400 font-medium">Clientes Ativos</span>
                      <Users className="w-6 h-6 text-amber-400" />
                    </div>
                    <span className="text-3xl font-bold text-white">1.240</span>
                    <span className="block text-xs text-slate-400 mt-2">Visitas únicas este mês</span>
                  </div>
                  <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-slate-400 font-medium">Taxa de Conversão</span>
                      <TrendingUp className="w-6 h-6 text-emerald-400" />
                    </div>
                    <span className="text-3xl font-bold text-white">3.4%</span>
                    <span className="block text-xs text-emerald-400 mt-2">+0.5% este mês</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Gráfico de Barras */}
                  <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 lg:col-span-2 h-96">
                    <h3 className="text-lg font-bold text-white mb-4">Vendas por Mês</h3>
                    <ResponsiveContainer width="100%" height="85%">
                      <BarChart data={salesData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                        <XAxis dataKey="name" stroke="#94a3b8" />
                        <YAxis stroke="#94a3b8" />
                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#fff' }} />
                        <Bar dataKey="vendas" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Gráfico de Pizza */}
                  <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 h-96">
                    <h3 className="text-lg font-bold text-white mb-4">Faturamento por Categoria</h3>
                    <ResponsiveContainer width="100%" height="70%">
                      <RePieChart>
                        <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8" label>
                          {categoryData.map((_entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#fff' }} />
                      </RePieChart>
                    </ResponsiveContainer>
                    <div className="flex justify-center space-x-6 mt-4">
                      {categoryData.map((cat, i) => (
                        <div key={i} className="flex items-center space-x-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                          <span className="text-sm text-slate-300">{cat.name} ({cat.value}%)</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ADMIN TAB: PRODUTOS (Adicionar / Editar / Excluir) */}
            {adminTab === 'products' && (
              <div>
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-3xl font-bold text-white">Gerenciar Produtos</h2>
                  <button 
                    onClick={() => { setEditingProduct(null); setNewProduct({ name: '', price: 0, category: 'Sites', description: '', image: '', features: [] }); }} 
                    className="bg-cyan-500 text-white px-5 py-2.5 rounded-xl font-medium shadow-lg hover:bg-cyan-400 transition-all flex items-center space-x-2"
                  >
                    <Plus className="w-5 h-5" />
                    <span>Novo Produto</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                  {/* Formulário Produto */}
                  <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 h-fit">
                    <h3 className="text-lg font-bold text-white mb-4">{editingProduct ? 'Editar Produto' : 'Criar Novo Produto'}</h3>
                    <form onSubmit={handleSaveProduct} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-400 mb-1">Nome do Produto</label>
                        <input 
                          type="text" 
                          required 
                          value={editingProduct ? editingProduct.name : newProduct.name}
                          onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, name: e.target.value}) : setNewProduct({...newProduct, name: e.target.value})}
                          className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-400 mb-1">Preço (R$)</label>
                          <input 
                            type="number" 
                            step="0.01"
                            required 
                            value={editingProduct ? editingProduct.price : newProduct.price}
                            onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, price: parseFloat(e.target.value)}) : setNewProduct({...newProduct, price: parseFloat(e.target.value)})}
                            className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-400 mb-1">Categoria</label>
                          <select 
                            value={editingProduct ? editingProduct.category : newProduct.category}
                            onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, category: e.target.value}) : setNewProduct({...newProduct, category: e.target.value})}
                            className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2.5 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                          >
                            <option value="Sites">Sites</option>
                            <option value="Produtos Digitais">Produtos Digitais</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-400 mb-1">Descrição</label>
                        <textarea 
                          required 
                          rows={3}
                          value={editingProduct ? editingProduct.description : newProduct.description}
                          onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, description: e.target.value}) : setNewProduct({...newProduct, description: e.target.value})}
                          className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-400 mb-1">URL da Imagem</label>
                        <input 
                          type="text" 
                          required 
                          value={editingProduct ? editingProduct.image : newProduct.image}
                          onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, image: e.target.value}) : setNewProduct({...newProduct, image: e.target.value})}
                          className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-400 mb-1">Vantagens / Recursos (Separados por vírgula)</label>
                        <input 
                          type="text" 
                          placeholder="Característica 1, Característica 2"
                          value={editingProduct ? editingProduct.features.join(', ') : newProduct.features.join(', ')}
                          onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, features: e.target.value.split(',').map(f => f.trim())}) : setNewProduct({...newProduct, features: e.target.value.split(',').map(f => f.trim())})}
                          className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />
                      </div>
                      <div className="flex space-x-3">
                        <button type="submit" className="flex-grow bg-cyan-500 text-white py-2.5 rounded-xl font-medium hover:bg-cyan-400 transition-all flex justify-center items-center space-x-2">
                          <Save className="w-5 h-5" />
                          <span>Salvar Produto</span>
                        </button>
                        {editingProduct && (
                          <button type="button" onClick={() => setEditingProduct(null)} className="bg-slate-600 text-white px-4 py-2.5 rounded-xl font-medium hover:bg-slate-500 transition-all">
                            Cancelar
                          </button>
                        )}
                      </div>
                    </form>
                  </div>

                  {/* Lista Produtos Admin */}
                  <div className="xl:col-span-2 bg-slate-800 p-6 rounded-2xl border border-slate-700 h-fit">
                    <h3 className="text-lg font-bold text-white mb-4">Lista de Produtos Cadastrados</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-slate-700/50 text-slate-400 text-xs uppercase tracking-wider">
                          <tr>
                            <th className="p-3">Produto</th>
                            <th className="p-3">Categoria</th>
                            <th className="p-3">Preço</th>
                            <th className="p-3">Ações</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-700">
                          {products.map(p => (
                            <tr key={p.id} className="hover:bg-slate-700/30">
                              <td className="p-3">
                                <div className="flex items-center space-x-3">
                                  <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                                  <span className="font-medium text-white">{p.name}</span>
                                </div>
                              </td>
                              <td className="p-3 text-slate-300">{p.category}</td>
                              <td className="p-3 font-medium text-cyan-400">R$ {p.price.toFixed(2)}</td>
                              <td className="p-3">
                                <div className="flex items-center space-x-2">
                                  <button onClick={() => setEditingProduct(p)} className="p-1.5 bg-slate-700 rounded-md text-cyan-400 hover:bg-slate-600">
                                    <Edit className="w-4 h-4" />
                                  </button>
                                  <button onClick={() => deleteProduct(p.id)} className="p-1.5 bg-slate-700 rounded-md text-red-400 hover:bg-slate-600">
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ADMIN TAB: PEDIDOS */}
            {adminTab === 'orders' && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-8">Gerenciar Pedidos</h2>
                <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 h-fit">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-700/50 text-slate-400 text-xs uppercase tracking-wider">
                        <tr>
                          <th className="p-3">ID</th>
                          <th className="p-3">Cliente</th>
                          <th className="p-3">Data</th>
                          <th className="p-3">Total</th>
                          <th className="p-3">Pagamento</th>
                          <th className="p-3">Status</th>
                          <th className="p-3">Ação</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-700">
                        {orders.map(o => (
                          <tr key={o.id} className="hover:bg-slate-700/30">
                            <td className="p-3 font-medium text-white">{o.id}</td>
                            <td className="p-3">
                              <p className="font-medium text-white">{o.customer.name}</p>
                              <p className="text-xs text-slate-400">{o.customer.email}</p>
                            </td>
                            <td className="p-3 text-slate-300">{o.date}</td>
                            <td className="p-3 font-medium text-cyan-400">R$ {o.total.toFixed(2)}</td>
                            <td className="p-3 text-slate-300">{o.paymentMethod}</td>
                            <td className="p-3">
                              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                o.status === 'Entregue' ? 'bg-emerald-500/20 text-emerald-400' :
                                o.status === 'Pago' ? 'bg-blue-500/20 text-blue-400' : 'bg-amber-500/20 text-amber-400'
                              }`}>
                                {o.status}
                              </span>
                            </td>
                            <td className="p-3">
                              <select 
                                value={o.status}
                                onChange={(e) => setOrders(orders.map(order => order.id === o.id ? {...order, status: e.target.value as any} : order))}
                                className="bg-slate-700 border border-slate-600 text-white text-xs rounded-md p-1.5"
                              >
                                <option value="Pendente">Pendente</option>
                                <option value="Pago">Pago</option>
                                <option value="Entregue">Entregue</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* ADMIN TAB: CONFIGURAÇÕES GERAIS DO SITE (O que o usuário pediu - Super Dinâmico!) */}
            {adminTab === 'settings' && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-8">Configurações do Site</h2>
                
                <form onSubmit={saveCompanySettings} className="space-y-8">
                  {/* Dados Básicos */}
                  <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
                      <Briefcase className="w-5 h-5 text-cyan-400" />
                      <span>Identidade da Empresa</span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-400 mb-1">Nome da Empresa</label>
                        <input 
                          type="text" 
                          required 
                          value={editSettings.companyName}
                          onChange={(e) => setEditSettings({...editSettings, companyName: e.target.value})}
                          className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-400 mb-1">E-mail de Contato</label>
                        <input 
                          type="email" 
                          required 
                          value={editSettings.email}
                          onChange={(e) => setEditSettings({...editSettings, email: e.target.value})}
                          className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Números de Telefone (WhatsApp) */}
                  <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
                      <Smartphone className="w-5 h-5 text-cyan-400" />
                      <span>Números de Telefone (WhatsApp)</span>
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                      {editSettings.phones.map(phone => (
                        <div key={phone.id} className="flex items-center justify-between p-4 bg-slate-700/50 border border-slate-600 rounded-xl">
                          <div>
                            <p className="font-semibold text-white">{phone.label}</p>
                            <p className="text-sm text-slate-400">{phone.number}</p>
                          </div>
                          <button type="button" onClick={() => deletePhoneNumber(phone.id)} className="p-2 text-red-400 hover:bg-slate-600 rounded-lg">
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-700 pt-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-400 mb-1">Tipo / Nome Contato</label>
                        <input 
                          type="text" 
                          placeholder="Ex: WhatsApp Vendas" 
                          value={newPhone.label}
                          onChange={(e) => setNewPhone({...newPhone, label: e.target.value})}
                          className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-400 mb-1">Número (Com DDD)</label>
                        <input 
                          type="text" 
                          placeholder="Ex: 41995236882" 
                          value={newPhone.number}
                          onChange={(e) => setNewPhone({...newPhone, number: e.target.value})}
                          className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />
                      </div>
                      <div className="flex items-end">
                        <button type="button" onClick={addPhoneNumber} className="w-full bg-slate-600 text-white py-2.5 rounded-lg font-medium hover:bg-slate-500 transition-all flex justify-center items-center space-x-2">
                          <Plus className="w-5 h-5" />
                          <span>Adicionar Número</span>
                        </button>
                      </div>
                    </div>
                  </div>

                   {/* TEMA E BRANDING (NOVA ABA - O que o usuário pediu!) */}
                   <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
                     <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
                       <Settings className="w-5 h-5 text-cyan-400" />
                       <span>Tema e Branding</span>
                     </h3>
                     
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       {/* Upload de Logo */}
                       <div className="md:col-span-2">
                         <label className="block text-sm font-medium text-slate-400 mb-2">Logo da Empresa</label>
                         <div className="border-2 border-dashed border-slate-600 rounded-xl p-6 text-center hover:border-cyan-500 transition-colors bg-slate-700/30">
                           {editSettings.theme.logo ? (
                             <div className="flex flex-col items-center">
                               <img 
                                 src={editSettings.theme.logo} 
                                 alt="Logo" 
                                 className="h-24 w-auto object-contain mb-4 rounded-lg"
                               />
                               <button 
                                 type="button"
                                 onClick={() => setEditSettings({...editSettings, theme: {...editSettings.theme, logo: ""}})}
                                 className="text-red-400 hover:text-red-300 text-sm flex items-center space-x-1"
                               >
                                 <Trash2 className="w-4 h-4" />
                                 <span>Remover Logo</span>
                               </button>
                             </div>
                           ) : (
                             <div className="space-y-2">
                               <div className="mx-auto w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center">
                                 <ShoppingBag className="w-8 h-8 text-slate-500" />
                               </div>
                               <p className="text-slate-400 text-sm">Arraste sua logo aqui ou clique para selecionar</p>
                               <input 
                                 type="text"
                                 placeholder="Cole o URL da sua logo aqui..."
                                 value={editSettings.theme.logo}
                                 onChange={(e) => setEditSettings({...editSettings, theme: {...editSettings.theme, logo: e.target.value}})}
                                 className="w-full max-w-md mx-auto bg-slate-700 border border-slate-600 rounded-lg p-2.5 text-white text-center placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                               />
                               <p className="text-xs text-slate-500">Recomendado: PNG ou SVG, 200x80px</p>
                             </div>
                           )}
                         </div>
                       </div>
                       
                       {/* Cores do Tema */}
                       <div>
                         <label className="block text-sm font-medium text-slate-400 mb-2">Cor Primária</label>
                         <div className="flex items-center space-x-3">
                           <input 
                             type="color"
                             value={editSettings.theme.primaryColor}
                             onChange={(e) => setEditSettings({...editSettings, theme: {...editSettings.theme, primaryColor: e.target.value}})}
                             className="w-16 h-12 rounded-lg cursor-pointer border-2 border-slate-600"
                           />
                           <input 
                             type="text"
                             value={editSettings.theme.primaryColor}
                             onChange={(e) => setEditSettings({...editSettings, theme: {...editSettings.theme, primaryColor: e.target.value}})}
                             className="flex-1 bg-slate-700 border border-slate-600 rounded-lg p-2.5 text-white font-mono text-sm"
                           />
                         </div>
                         <p className="text-xs text-slate-500 mt-1">Usada em botões principais e destaques</p>
                       </div>
                       
                       <div>
                         <label className="block text-sm font-medium text-slate-400 mb-2">Cor Secundária</label>
                         <div className="flex items-center space-x-3">
                           <input 
                             type="color"
                             value={editSettings.theme.secondaryColor}
                             onChange={(e) => setEditSettings({...editSettings, theme: {...editSettings.theme, secondaryColor: e.target.value}})}
                             className="w-16 h-12 rounded-lg cursor-pointer border-2 border-slate-600"
                           />
                           <input 
                             type="text"
                             value={editSettings.theme.secondaryColor}
                             onChange={(e) => setEditSettings({...editSettings, theme: {...editSettings.theme, secondaryColor: e.target.value}})}
                             className="flex-1 bg-slate-700 border border-slate-600 rounded-lg p-2.5 text-white font-mono text-sm"
                           />
                         </div>
                         <p className="text-xs text-slate-500 mt-1">Usada em gradientes e backgrounds</p>
                       </div>
                       
                       <div>
                         <label className="block text-sm font-medium text-slate-400 mb-2">Cor de Destaque</label>
                         <div className="flex items-center space-x-3">
                           <input 
                             type="color"
                             value={editSettings.theme.accentColor}
                             onChange={(e) => setEditSettings({...editSettings, theme: {...editSettings.theme, accentColor: e.target.value}})}
                             className="w-16 h-12 rounded-lg cursor-pointer border-2 border-slate-600"
                           />
                           <input 
                             type="text"
                             value={editSettings.theme.accentColor}
                             onChange={(e) => setEditSettings({...editSettings, theme: {...editSettings.theme, accentColor: e.target.value}})}
                             className="flex-1 bg-slate-700 border border-slate-600 rounded-lg p-2.5 text-white font-mono text-sm"
                           />
                         </div>
                         <p className="text-xs text-slate-500 mt-1">Usada em ícones e detalhes</p>
                       </div>
                       
                       {/* Preview das Cores */}
                       <div className="md:col-span-2">
                         <label className="block text-sm font-medium text-slate-400 mb-2">Preview das Cores</label>
                         <div className="flex space-x-4">
                           <div 
                             className="flex-1 h-16 rounded-lg shadow-lg flex items-center justify-center text-white font-bold text-sm"
                             style={{ backgroundColor: editSettings.theme.primaryColor }}
                           >
                             Primária
                           </div>
                           <div 
                             className="flex-1 h-16 rounded-lg shadow-lg flex items-center justify-center text-white font-bold text-sm"
                             style={{ backgroundColor: editSettings.theme.secondaryColor }}
                           >
                             Secundária
                           </div>
                           <div 
                             className="flex-1 h-16 rounded-lg shadow-lg flex items-center justify-center text-white font-bold text-sm"
                             style={{ backgroundColor: editSettings.theme.accentColor }}
                           >
                             Destaque
                           </div>
                         </div>
                       </div>
                     </div>
                   </div>

                   {/* Formas de Pagamento (PIX, Cartão) */}
                   <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
                     <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
                       <CreditCard className="w-5 h-5 text-cyan-400" />
                       <span>Formas de Pagamento Permitidas</span>
                     </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Pagamento via PIX */}
                      <div className="p-5 bg-slate-700/50 border border-slate-600 rounded-xl space-y-4">
                        <div className="flex justify-between items-center">
                          <h4 className="font-bold text-white flex items-center space-x-2">
                            <Check className="w-5 h-5 text-emerald-400" />
                            <span>Configuração do PIX</span>
                          </h4>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={editSettings.payments.pix.active}
                              onChange={(e) => setEditSettings({...editSettings, payments: { ...editSettings.payments, pix: { ...editSettings.payments.pix, active: e.target.checked } }})}
                              className="sr-only peer" 
                            />
                            <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                          </label>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-400 mb-1">Chave PIX</label>
                          <input 
                            type="text" 
                            disabled={!editSettings.payments.pix.active}
                            value={editSettings.payments.pix.key}
                            onChange={(e) => setEditSettings({...editSettings, payments: { ...editSettings.payments, pix: { ...editSettings.payments.pix, key: e.target.value } }})}
                            className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:opacity-50"
                          />
                        </div>
                      </div>

                      {/* Pagamento via Cartão Crédito */}
                      <div className="p-5 bg-slate-700/50 border border-slate-600 rounded-xl space-y-4">
                        <div className="flex justify-between items-center">
                          <h4 className="font-bold text-white flex items-center space-x-2">
                            <CreditCard className="w-5 h-5 text-cyan-400" />
                            <span>Configuração do Cartão</span>
                          </h4>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={editSettings.payments.creditCard.active}
                              onChange={(e) => setEditSettings({...editSettings, payments: { ...editSettings.payments, creditCard: { ...editSettings.payments.creditCard, active: e.target.checked } }})}
                              className="sr-only peer" 
                            />
                            <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                          </label>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">Max Parcelas</label>
                            <select 
                              disabled={!editSettings.payments.creditCard.active}
                              value={editSettings.payments.creditCard.installments}
                              onChange={(e) => setEditSettings({...editSettings, payments: { ...editSettings.payments, creditCard: { ...editSettings.payments.creditCard, installments: parseInt(e.target.value) } }})}
                              className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2.5 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:opacity-50"
                            >
                              {[1, 2, 3, 6, 12, 18, 24].map(n => <option key={n} value={n}>{n}x</option>)}
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">Taxa de Juros (%)</label>
                            <input 
                              type="number" 
                              step="0.01"
                              disabled={!editSettings.payments.creditCard.active}
                              value={editSettings.payments.creditCard.interestRate}
                              onChange={(e) => setEditSettings({...editSettings, payments: { ...editSettings.payments, creditCard: { ...editSettings.payments.creditCard, interestRate: parseFloat(e.target.value) } }})}
                              className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:opacity-50"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Salvar TUDO */}
                  <div className="flex justify-end">
                    <button type="submit" className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-3 rounded-xl font-bold text-lg shadow-lg hover:from-cyan-400 hover:to-blue-500 transition-all flex items-center space-x-2">
                      <Save className="w-5 h-5" />
                      <span>Salvar Todas as Configurações</span>
                    </button>
                  </div>
                </form>
              </div>
            )}
          </main>
        </div>
      )}

       {/* VIEW: GUIA DE HOSPEDAGEM */}
        {view === 'hosting' && (
          <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Hero do Guia */}
            <div className="text-center mb-10">
              <div className="inline-flex items-center space-x-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-1.5 mb-4">
                <Rocket className="w-4 h-4 text-cyan-400" />
                <span className="text-cyan-400 text-sm font-semibold">Guia Passo a Passo</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold mb-4 text-white">
                Como Hospedar seu Site <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">GRÁTIS</span>
              </h1>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                Método mais fácil usando GitHub + Vercel. A Vercel faz o build automaticamente — você não precisa gerar nenhuma pasta!
              </p>
            </div>

            {/* Aviso Importante */}
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-5 mb-8 flex items-start space-x-3">
              <AlertTriangle className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-yellow-400 font-bold">⚠️ Atenção: Método Correto para seu Caso</h3>
                <p className="text-slate-300 text-sm mt-1">
                  Como você tem apenas os arquivos de código (<code className="bg-slate-700 px-1.5 py-0.5 rounded text-cyan-400 text-xs">src</code>, <code className="bg-slate-700 px-1.5 py-0.5 rounded text-cyan-400 text-xs">package.json</code>, etc.), 
                  o método correto é usar <strong className="text-white">GitHub + Vercel</strong>. A Vercel vai compilar seu site automaticamente na nuvem!
                </p>
              </div>
            </div>
 
            {/* Método Escolhido */}
            <div className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-500/20 rounded-2xl p-6 mb-8">
              <div className="flex items-center space-x-3 mb-2">
                <Zap className="w-6 h-6 text-yellow-400" />
                <h2 className="text-xl font-bold text-white">Método: GitHub + Vercel (Automático)</h2>
              </div>
              <p className="text-slate-300">
                Você sobe o código no GitHub e a Vercel faz todo o trabalho pesado: compila, publica e mantém online. Toda vez que atualizar o código, o site atualiza sozinho!
              </p>
              <div className="flex flex-wrap gap-3 mt-4">
                <span className="flex items-center space-x-1 text-sm text-slate-400"><Clock className="w-4 h-4 text-cyan-400" /><span>Tempo: ~10 minutos</span></span>
                <span className="flex items-center space-x-1 text-sm text-slate-400"><Award className="w-4 h-4 text-cyan-400" /><span>100% Gratuito</span></span>
                <span className="flex items-center space-x-1 text-sm text-slate-400"><Star className="w-4 h-4 text-cyan-400" /><span>Atualização automática</span></span>
              </div>
            </div>
 
            {/* Passo a Passo Interativo */}
            <div className="space-y-6">
              {/* Passo 1 */}
              <div className={`bg-slate-800/50 border rounded-2xl p-6 transition-all ${currentHostingStep === 0 ? 'border-cyan-500 shadow-lg shadow-cyan-500/10' : 'border-slate-700'}`}>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg">1</div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-bold text-white mb-2">Crie uma conta no GitHub</h3>
                    <p className="text-slate-400 mb-4">
                      O GitHub é onde seu código ficará guardado na nuvem. Crie uma conta gratuita:
                    </p>
                    <a 
                      href="https://github.com/signup" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:from-cyan-400 hover:to-blue-500 transition-all shadow-lg"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                      <span>Criar conta no GitHub</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <div className="bg-slate-900 rounded-xl p-4 border border-slate-700 mt-4">
                      <p className="text-sm text-slate-400">
                        💡 <strong className="text-white">Dica:</strong> Use seu e-mail. É grátis e leva 1 minuto. Escolha um nome de usuário fácil de lembrar!
                      </p>
                    </div>
                    <button 
                      onClick={() => setCurrentHostingStep(1)}
                      className="mt-4 bg-cyan-500 hover:bg-cyan-400 text-white px-5 py-2 rounded-lg font-medium transition-all flex items-center space-x-2"
                    >
                      <span>Já criei minha conta! Próximo →</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
 
              {/* Passo 2 */}
              <div className={`bg-slate-800/50 border rounded-2xl p-6 transition-all ${currentHostingStep >= 1 ? 'border-cyan-500 shadow-lg shadow-cyan-500/10' : 'border-slate-700 opacity-50'}`}>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg">2</div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-bold text-white mb-2">Crie um repositório no GitHub</h3>
                    <p className="text-slate-400 mb-4">
                      Um repositório é como uma "pasta" na nuvem onde seu código ficará. Siga os passos:
                    </p>
                    <div className="bg-slate-900 rounded-xl p-5 border border-slate-700 space-y-3">
                      <div className="flex items-start space-x-3">
                        <span className="bg-cyan-500/20 text-cyan-400 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">1</span>
                        <p className="text-slate-300 text-sm">No GitHub, clique no botão <strong className="text-white">"+"</strong> no canto superior direito e depois em <strong className="text-white">"New repository"</strong></p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="bg-cyan-500/20 text-cyan-400 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">2</span>
                        <p className="text-slate-300 text-sm">Em <strong className="text-white">"Repository name"</strong>, digite um nome (ex: <code className="text-cyan-400">meu-site</code>)</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="bg-cyan-500/20 text-cyan-400 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">3</span>
                        <p className="text-slate-300 text-sm">Deixe como <strong className="text-white">Public</strong> (grátis) ou <strong className="text-white">Private</strong></p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="bg-cyan-500/20 text-cyan-400 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">4</span>
                        <p className="text-slate-300 text-sm">Clique no botão verde <strong className="text-white">"Create repository"</strong></p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setCurrentHostingStep(2)}
                      className="mt-4 bg-cyan-500 hover:bg-cyan-400 text-white px-5 py-2 rounded-lg font-medium transition-all flex items-center space-x-2"
                    >
                      <span>Repositório criado! Próximo →</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
 
              {/* Passo 3 */}
              <div className={`bg-slate-800/50 border rounded-2xl p-6 transition-all ${currentHostingStep >= 2 ? 'border-cyan-500 shadow-lg shadow-cyan-500/10' : 'border-slate-700 opacity-50'}`}>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg">3</div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-bold text-white mb-2">Suba os arquivos pelo navegador (SEM TERMINAL!)</h3>
                    <p className="text-slate-400 mb-4">
                      O jeito mais fácil: subir os arquivos direto pelo site do GitHub, sem precisar instalar nada no computador!
                    </p>
                    <div className="bg-slate-900 rounded-xl p-5 border border-slate-700 space-y-3">
                      <div className="flex items-start space-x-3">
                        <span className="bg-cyan-500/20 text-cyan-400 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">1</span>
                        <p className="text-slate-300 text-sm">No seu repositório criado, clique em <strong className="text-white">"uploading an existing file"</strong> (link azul na página)</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="bg-cyan-500/20 text-cyan-400 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">2</span>
                        <p className="text-slate-300 text-sm">Arraste <strong className="text-white">TODOS</strong> os arquivos e pastas do seu projeto para a área de upload: <code className="text-cyan-400">src/</code>, <code className="text-cyan-400">index.html</code>, <code className="text-cyan-400">package.json</code>, <code className="text-cyan-400">vite.config.ts</code>, <code className="text-cyan-400">tsconfig.json</code>, etc.</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="bg-cyan-500/20 text-cyan-400 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">3</span>
                        <p className="text-slate-300 text-sm">Role até o final e clique no botão verde <strong className="text-white">"Commit changes"</strong></p>
                      </div>
                    </div>
                    <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4 mt-4">
                      <p className="text-sm text-yellow-300">
                        ⚡ <strong>Importante:</strong> Suba os arquivos da pasta raiz do projeto (onde estão <code className="text-cyan-400">package.json</code>, <code className="text-cyan-400">src/</code>, etc.). Não precisa subir a pasta <code className="text-cyan-400">node_modules</code>!
                      </p>
                    </div>
                    <button 
                      onClick={() => setCurrentHostingStep(3)}
                      className="mt-4 bg-cyan-500 hover:bg-cyan-400 text-white px-5 py-2 rounded-lg font-medium transition-all flex items-center space-x-2"
                    >
                      <span>Arquivos enviados! Próximo →</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
 
              {/* Passo 4 */}
              <div className={`bg-slate-800/50 border rounded-2xl p-6 transition-all ${currentHostingStep >= 3 ? 'border-cyan-500 shadow-lg shadow-cyan-500/10' : 'border-slate-700 opacity-50'}`}>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg">4</div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-bold text-white mb-2">Crie uma conta na Vercel</h3>
                    <p className="text-slate-400 mb-4">
                      A Vercel é a plataforma que vai hospedar seu site de graça. Crie a conta usando o GitHub:
                    </p>
                    <a 
                      href="https://vercel.com/signup" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 bg-black text-white px-6 py-3 rounded-xl font-bold hover:bg-gray-800 transition-all shadow-lg border border-gray-700"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M24 22.525H0l12-21.05 12 21.05z"/></svg>
                      <span>Criar conta na Vercel</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <div className="bg-slate-900 rounded-xl p-4 border border-slate-700 mt-4">
                      <p className="text-sm text-slate-400">
                        💡 <strong className="text-white">Importante:</strong> Clique em <strong className="text-white">"Continue with GitHub"</strong> para conectar com sua conta do GitHub. Isso permite que a Vercel veja seus repositórios!
                      </p>
                    </div>
                    <button 
                      onClick={() => setCurrentHostingStep(4)}
                      className="mt-4 bg-cyan-500 hover:bg-cyan-400 text-white px-5 py-2 rounded-lg font-medium transition-all flex items-center space-x-2"
                    >
                      <span>Conta na Vercel criada! Próximo →</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
 
              {/* Passo 5 */}
              <div className={`bg-slate-800/50 border rounded-2xl p-6 transition-all ${currentHostingStep >= 4 ? 'border-cyan-500 shadow-lg shadow-cyan-500/10' : 'border-slate-700 opacity-50'}`}>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg">5</div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-bold text-white mb-2">Importe seu projeto na Vercel</h3>
                    <p className="text-slate-400 mb-4">
                      Agora conecte seu repositório do GitHub à Vercel. É super simples:
                    </p>
                    <div className="bg-slate-900 rounded-xl p-5 border border-slate-700 space-y-3">
                      <div className="flex items-start space-x-3">
                        <span className="bg-cyan-500/20 text-cyan-400 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">1</span>
                        <p className="text-slate-300 text-sm">Na Vercel, clique em <strong className="text-white">"Add New..."</strong> → <strong className="text-white">"Project"</strong></p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="bg-cyan-500/20 text-cyan-400 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">2</span>
                        <p className="text-slate-300 text-sm">Você verá seus repositórios do GitHub. Encontre o seu e clique em <strong className="text-white">"Import"</strong></p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="bg-cyan-500/20 text-cyan-400 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">3</span>
                        <p className="text-slate-300 text-sm">A Vercel detecta automaticamente que é um projeto <strong className="text-white">Vite + React</strong>. Não precisa mudar nada!</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <span className="bg-cyan-500/20 text-cyan-400 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">4</span>
                        <p className="text-slate-300 text-sm">Clique no botão azul <strong className="text-white">"Deploy"</strong> e aguarde ~1 minuto</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setCurrentHostingStep(5)}
                      className="mt-4 bg-cyan-500 hover:bg-cyan-400 text-white px-5 py-2 rounded-lg font-medium transition-all flex items-center space-x-2"
                    >
                      <span>Deploy feito! Próximo →</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
 
              {/* Passo 6 - SUCESSO! */}
              <div className={`bg-slate-800/50 border rounded-2xl p-6 transition-all ${currentHostingStep >= 5 ? 'border-green-500 shadow-lg shadow-green-500/10' : 'border-slate-700 opacity-50'}`}>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center text-white font-bold text-lg">6</div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-bold text-white mb-2">🎉 Pronto! Seu site está no ar!</h3>
                    <p className="text-slate-400 mb-4">
                      A Vercel vai te dar um link como: <code className="bg-slate-700 px-2 py-0.5 rounded text-green-400 text-sm">meu-site.vercel.app</code>
                    </p>
                    <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-5">
                      <div className="flex items-center space-x-2 mb-3">
                        <CheckCircle2 className="w-6 h-6 text-green-400" />
                        <span className="text-green-400 font-bold text-lg">Site Publicado com Sucesso!</span>
                      </div>
                      <p className="text-slate-300 text-sm mb-3">
                        Seu site está acessível do mundo inteiro! Compartilhe o link com seus clientes. 🌍
                      </p>
                      <div className="bg-slate-900/50 rounded-lg p-3 space-y-2">
                        <p className="text-white text-sm font-semibold">✨ Vantagens extras:</p>
                        <p className="text-slate-300 text-sm">• <strong className="text-white">HTTPS automático</strong> — seu site já tem cadeado de segurança 🔒</p>
                        <p className="text-slate-300 text-sm">• <strong className="text-white">CDN global</strong> — carrega rápido em qualquer lugar do mundo 🌐</p>
                        <p className="text-slate-300 text-sm">• <strong className="text-white">Atualização automática</strong> — toda vez que enviar código novo pro GitHub, o site atualiza sozinho! 🔄</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
 
            {/* Bônus: Personalizar o nome */}
            <div className="mt-10 bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-400" />
                <span>Bônus 1: Trocar o nome do site</span>
              </h3>
              <p className="text-slate-400 mb-4">
                Mude o nome do link para algo mais profissional:
              </p>
              <div className="bg-slate-900 rounded-xl p-4 border border-slate-700 space-y-3">
                <div className="flex items-center space-x-3">
                  <span className="text-cyan-400 font-bold">1.</span>
                  <p className="text-slate-300 text-sm">Na Vercel, clique no seu projeto</p>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-cyan-400 font-bold">2.</span>
                  <p className="text-slate-300 text-sm">Vá em <strong className="text-white">Settings</strong> → <strong className="text-white">Domains</strong></p>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-cyan-400 font-bold">3.</span>
                  <p className="text-slate-300 text-sm">Edite o nome para algo como <code className="text-cyan-400">meusite-pro.vercel.app</code></p>
                </div>
              </div>
            </div>
 
            {/* Bônus: Domínio próprio */}
            <div className="mt-6 bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
                <Globe className="w-5 h-5 text-blue-400" />
                <span>Bônus 2: Domínio próprio (.com.br)</span>
              </h3>
              <p className="text-slate-400 mb-4">
                Compre um domínio por ~R$40/ano no <strong className="text-white">registro.br</strong> e conecte na Vercel de graça:
              </p>
              <div className="bg-slate-900 rounded-xl p-4 border border-slate-700 space-y-3">
                <div className="flex items-center space-x-3">
                  <span className="text-blue-400 font-bold">1.</span>
                  <p className="text-slate-300 text-sm">Acesse <strong className="text-white">registro.br</strong> e compre seu domínio (ex: <code className="text-cyan-400">meusite.com.br</code>)</p>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-blue-400 font-bold">2.</span>
                  <p className="text-slate-300 text-sm">Na Vercel: <strong className="text-white">Settings</strong> → <strong className="text-white">Domains</strong> → Adicione seu domínio</p>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-blue-400 font-bold">3.</span>
                  <p className="text-slate-300 text-sm">A Vercel vai te dar os dados de DNS. Copie e cole no painel do registro.br. Pronto! 🎉</p>
                </div>
              </div>
            </div>

            {/* Resumo Visual */}
            <div className="mt-10 bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
                <ListChecks className="w-5 h-5 text-cyan-400" />
                <span>Resumo Rápido</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-2xl">🐙</span>
                    <span className="text-white font-bold">GitHub</span>
                  </div>
                  <p className="text-slate-400 text-sm">Crie conta → Novo repositório → Suba os arquivos pelo navegador</p>
                </div>
                <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-2xl">▲</span>
                    <span className="text-white font-bold">Vercel</span>
                  </div>
                  <p className="text-slate-400 text-sm">Crie conta com GitHub → Importe o projeto → Clique Deploy</p>
                </div>
              </div>
              <div className="mt-4 bg-green-500/10 border border-green-500/20 rounded-xl p-4 text-center">
                <p className="text-green-400 font-bold">✅ Resultado: Site online com link <code className="bg-slate-700 px-2 py-0.5 rounded text-sm">seusite.vercel.app</code></p>
              </div>
            </div>
 
            {/* Botão voltar */}
            <div className="mt-10 text-center">
              <button 
                onClick={() => setView('store')}
                className="bg-slate-700 hover:bg-slate-600 text-white px-8 py-3 rounded-xl font-semibold transition-all flex items-center space-x-2 mx-auto"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Voltar ao Site</span>
              </button>
            </div>
          </main>
        )}

       {/* FOOTER */}
       {view !== 'admin' && (
         <footer className="bg-slate-800 border-t border-slate-700 mt-16">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
             <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
               <div>
                 <div className="flex items-center space-x-2 mb-4">
                   {settings.theme.logo ? (
                     <img 
                       src={settings.theme.logo} 
                       alt="Logo" 
                       className="h-6 w-auto rounded-lg"
                     />
                   ) : (
                     <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-2 rounded-lg">
                       <ShoppingBag className="w-5 h-5 text-white" />
                     </div>
                   )}
                   <span 
                     className="font-bold text-lg"
                     style={{
                       background: `linear-gradient(to right, ${settings.theme.primaryColor}, ${settings.theme.secondaryColor})`,
                       WebkitBackgroundClip: 'text',
                       WebkitTextFillColor: 'transparent',
                       backgroundClip: 'text'
                     }}
                   >
                     {settings.companyName}
                   </span>
                 </div>
                 <p className="text-slate-400 text-sm">
                   Criação de sites de alta conversão e comercialização de infoprodutos e softwares de automação digitais.
                 </p>
               </div>

              <div>
                <h4 className="text-white font-bold mb-4">Links Úteis</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li><button onClick={() => setView('store')} className="hover:text-cyan-400">Ver Produtos</button></li>
                  <li><button onClick={() => openWhatsApp("Olá! Quero tirar algumas dúvidas.")} className="hover:text-cyan-400">Tirar Dúvidas</button></li>
                  <li><button onClick={() => setView('hosting')} className="hover:text-cyan-400 flex items-center space-x-1"><Cloud className="w-3 h-3" /><span>Como Hospedar Grátis</span></button></li>
                  <li><button onClick={() => setView('admin')} className="hover:text-cyan-400">Painel de Administrador</button></li>
                </ul>
              </div>

              <div>
                <h4 className="text-white font-bold mb-4">Fale Conosco</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-cyan-400" />
                    <span>{settings.email}</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-cyan-400" />
                    <span>{settings.address}</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-white font-bold mb-4">Atendimento WhatsApp</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  {settings.phones.map(phone => (
                    <li key={phone.id} className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-cyan-400" />
                      <button onClick={() => openWhatsApp(`Olá, estou vindo do site e gostaria de falar com ${phone.label}`, phone.number)} className="hover:text-cyan-400 text-left">
                        {phone.label}: {phone.number}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-slate-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400">
              <p>&copy; {new Date().getFullYear()} {settings.companyName}. Todos os direitos reservados.</p>
              <p className="mt-4 md:mt-0">Feito com ❤️ por desenvolvedores apaixonados por web.</p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
