import { supabase } from './supabase';

export const getInitialData = () => {
  // Basic mock initialization for local development without Supabase keys
  const users = [
    {
      id: "u1",
      email: "user@example.com",
      password: "password123",
      role: "user",
      name: "Alex Subscriber",
      subscription: { status: "active", plan: "monthly", renewalDate: "2026-04-20" },
      charityId: "c1",
      charityPercentage: 15,
      scores: [
        { id: "s1", date: "2026-03-10", score: 38 },
        { id: "s2", date: "2026-03-12", score: 42 }
      ],
      winnings: 0
    },
    {
      id: "admin",
      email: "admin@heroes",
      password: "admin",
      role: "admin",
      name: "System Admin"
    }
  ];

  const charities = [
    {
      id: "c1",
      name: "Green Fairways Foundation",
      description: "Supporting young athletes to access premium golf facilities.",
      longDescription: "Green Fairways believes that every child, regardless of socio-economic background, deserves the chance to play golf. We provide equipment, elite coaching, and course access to underrepresented youth globally.",
      category: "Sports",
      impact: "500+ children supported",
      image: "https://images.unsplash.com/photo-1593111774240-d5def4078832?auto=format&fit=crop&q=80&w=800",
      events: ["Annual Charity Drive - June", "Youth Golf Clinic - August"]
    },
    {
      id: "c2",
      name: "Tee Off For Tomorrow",
      description: "Providing scholarships for college golfers.",
      longDescription: "We provide comprehensive college scholarships for exceptional young golfers who demonstrate both athletic talent and academic excellence. Your donation funds their tuition and sports equipment.",
      category: "Education",
      impact: "50+ full scholarships awarded",
      image: "https://images.unsplash.com/photo-1535136104956-611ffc91b8d2?auto=format&fit=crop&q=80&w=800",
      events: ["Masters Weekend Fundraiser", "Alumni Tournament"]
    },
    {
      id: "c3",
      name: "Putt For Life",
      description: "Funding cancer research through the sport we love.",
      longDescription: "Putt For Life partners with leading medical research organizations to fund breakthrough cancer treatments. Every swing helps us get closer to a cure. We host nationwide tournaments dedicated to fundraising.",
      category: "Health",
      impact: "$2M+ raised for research",
      image: "https://images.unsplash.com/photo-1587304192372-ddce7a86f916?auto=format&fit=crop&q=80&w=800",
      events: ["Drive Out Cancer Tournament - October"]
    },
    {
      id: "c4",
      name: "Eco Links",
      description: "Transforming courses into sustainable, eco habitats.",
      longDescription: "We work directly with golf course architects and managers to implement sustainable practices, drastically reduce water usage, and promote local wildlife conservation on golf properties.",
      category: "Environment",
      impact: "100+ courses certified green",
      image: "https://images.unsplash.com/photo-1542330952-32a51f0ab95f?auto=format&fit=crop&q=80&w=800",
      events: ["Green Course Certification Workshop"]
    }
  ];

  const draws = [
    { id: "d1", month: "February 2026", status: "completed", logic: "random", pool: 15000, winners: 4, winningNumbers: [38, 42, 12, 18, 20] }
  ];

  return { users, charities, draws };
};

export const api = {

  async loadData() {
    const stored = localStorage.getItem('mock_db');
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed;
    }
    const initial = getInitialData();
    localStorage.setItem('mock_db', JSON.stringify(initial));
    return initial;
  },

  saveData(data) {
    localStorage.setItem('mock_db', JSON.stringify(data));
  },

  // Simple auth
  async login(email, password) {
    if (supabase) {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('email', email)
        .eq('password', password)
        .single();

      if (data) {
        localStorage.setItem('auth_user', JSON.stringify({ id: data.id, role: data.role }));
        return { success: true, user: data };
      }
      return { success: false, error: "Invalid credentials." };
    }

    // Fallback
    const data = await this.loadData();
    const user = data.users.find(u => u.email === email && u.password === password);
    if (user) {
      localStorage.setItem('auth_user', JSON.stringify({ id: user.id, role: user.role }));
      return { success: true, user };
    }
    return { success: false, error: "Invalid credentials. Try user@example.com / password123" };
  },

  async registerUser(name, email, password) {
    if (supabase) {
      const { data: existing } = await supabase.from('profiles').select('id').eq('email', email).single();
      if (existing) return { success: false, error: "Email already registered" };

      const { data, error } = await supabase.from('profiles').insert([
        { email, password, name, role: 'user' }
      ]).select().single();

      if (error) return { success: false, error: error.message };
      localStorage.setItem('auth_user', JSON.stringify({ id: data.id, role: data.role }));
      return { success: true, user: data };
    }

    // Fallback
    const data = await this.loadData();
    if (data.users.find(u => u.email === email)) {
      return { success: false, error: "Email already registered" };
    }

    const newUser = { id: "u_" + Date.now(), email, password, role: "user", name, scores: [], winnings: 0 };
    data.users.push(newUser);
    this.saveData(data);
    localStorage.setItem('auth_user', JSON.stringify({ id: newUser.id, role: newUser.role }));
    return { success: true, user: newUser };
  },

  async registerAdmin(name, email, password) {
    if (supabase) {
      const { data, error } = await supabase.from('profiles').insert([
        { email, password, name, role: 'admin' }
      ]).select().single();

      if (error) return { success: false, error: error.message };
      localStorage.setItem('auth_user', JSON.stringify({ id: data.id, role: data.role }));
      return { success: true, user: data };
    }

    // Fallback
    const data = await this.loadData();
    const newAdmin = { id: "a_" + Date.now(), email, password, role: "admin", name };
    data.users.push(newAdmin);
    this.saveData(data);
    localStorage.setItem('auth_user', JSON.stringify({ id: newAdmin.id, role: newAdmin.role }));
    return { success: true, user: newAdmin };
  },

  logout() {
    localStorage.removeItem('auth_user');
  },

  async getCurrentUser() {
    const session = localStorage.getItem('auth_user');
    if (!session) return null;
    const { id } = JSON.parse(session);

    if (supabase) {
      const { data } = await supabase.from('profiles').select('*').eq('id', id).single();
      return data;
    }

    const data = await this.loadData();
    return data.users.find(u => u.id === id);
  },

  // Score management
  async addScore(userId, scoreValue) {
    if (supabase) {
      await supabase.from('scores').insert([{ user_id: userId, score: Number(scoreValue) }]);
      const { data } = await supabase.from('scores').select('*').eq('user_id', userId).order('created_at', { ascending: false }).limit(5);
      return data;
    }

    const data = await this.loadData();
    const user = data.users.find(u => u.id === userId);
    if (!user.scores) user.scores = [];
    user.scores.unshift({ id: Date.now().toString(), date: new Date().toISOString().split('T')[0], score: Number(scoreValue) });
    if (user.scores.length > 5) user.scores = user.scores.slice(0, 5);
    this.saveData(data);
    return user.scores;
  },

  // Charity Updates
  async updateCharitySettings(userId, charityId, percentage) {
    if (supabase) {
      await supabase.from('profiles').update({ charity_id: charityId, charity_percentage: percentage }).eq('id', userId);
      return;
    }
    const data = await this.loadData();
    const user = data.users.find(u => u.id === userId);
    if (user) {
      user.charityId = charityId;
      user.charityPercentage = Math.max(10, Math.min(100, Number(percentage)));
      this.saveData(data);
    }
  },

  // Subscription
  async subscribe(userId, plan) {
    const d = new Date();
    d.setMonth(d.getMonth() + (plan === 'yearly' ? 12 : 1));

    if (supabase) {
      await supabase.from('subscriptions').upsert({
        user_id: userId,
        plan,
        status: 'active',
        renewal_date: d.toISOString().split('T')[0]
      });
      return await this.getCurrentUser();
    }

    const data = await this.loadData();
    const user = data.users.find(u => u.id === userId);
    user.subscription = { status: 'active', plan, renewalDate: d.toISOString().split('T')[0] };
    this.saveData(data);
    return user;
  },

  // Admin Tools & Getters
  async getAllUsers() {
    if (supabase) {
      const { data } = await supabase.from('profiles').select('*').eq('role', 'user');
      return data || [];
    }
    return (await this.loadData()).users.filter(u => u.role === 'user');
  },

  async getCharities() {
    if (supabase) {
      const { data } = await supabase.from('charities').select('*');
      return data || [];
    }
    return getInitialData().charities; // use local mock default
  },

  async getDraws() {
    if (supabase) {
      const { data } = await supabase.from('draws').select('*').order('created_at', { ascending: false });
      return data || [];
    }
    return (await this.loadData()).draws;
  },

  async runDraw(logic) {
    const winningNumbers = [];
    while (winningNumbers.length < 5) {
      const r = Math.floor(Math.random() * 45) + 1;
      if (winningNumbers.indexOf(r) === -1) winningNumbers.push(r);
    }

    const newDraw = {
      id: supabase ? undefined : Date.now().toString(),
      month: new Date().toLocaleString('default', { month: 'long', year: 'numeric' }),
      status: 'completed',
      logic,
      pool: 50000,
      winning_numbers: winningNumbers,
      winners: Math.floor(Math.random() * 5)
    };

    if (supabase) {
      const { data } = await supabase.from('draws').insert([newDraw]).select().single();
      return data;
    }

    const data = await this.loadData();
    newDraw.winningNumbers = winningNumbers; // Map back to mock logic
    data.draws.unshift(newDraw);
    this.saveData(data);
    return newDraw;
  }
};
