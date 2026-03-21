import { supabase } from './supabase';

export const getInitialData = () => {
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
        { id: "s1", date: "2026-03-08", score: 38 },
        { id: "s2", date: "2026-03-10", score: 42 },
        { id: "s3", date: "2026-03-12", score: 12 },
        { id: "s4", date: "2026-03-15", score: 18 },
        { id: "s5", date: "2026-03-18", score: 20 }
      ],
      winnings: 0,
      pendingVerification: null // e.g., { drawId: "d1", matchLevel: 5, amount: 20000, docStatus: 'pending' }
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
      longDescription: "Green Fairways believes that every child, regardless of socio-economic background, deserves the chance to play golf.",
      category: "Sports",
      impact: "500+ children supported",
      image: "https://images.unsplash.com/photo-1593111774240-d5def4078832?auto=format&fit=crop&q=80&w=800",
      events: ["Annual Charity Drive - June"]
    },
    {
      id: "c2",
      name: "Tee Off For Tomorrow",
      description: "Providing scholarships for college golfers.",
      longDescription: "We provide comprehensive college scholarships for exceptional young golfers.",
      category: "Education",
      impact: "50+ full scholarships awarded",
      image: "https://images.unsplash.com/photo-1535136104956-611ffc91b8d2?auto=format&fit=crop&q=80&w=800",
      events: ["Masters Weekend Fundraiser", "Alumni Tournament"]
    }
  ];

  const draws = [];

  return { users, charities, draws };
};

export const api = {

  async loadData() {
    if (supabase) return null; // We use supabase fully if connected
    const stored = localStorage.getItem('mock_db_v2');
    if (stored) return JSON.parse(stored);
    const initial = getInitialData();
    localStorage.setItem('mock_db_v2', JSON.stringify(initial));
    return initial;
  },

  saveData(data) {
    if (!supabase) localStorage.setItem('mock_db_v2', JSON.stringify(data));
  },

  async login(email, password) {
    if (supabase) {
      const { data } = await supabase.from('profiles').select('*').eq('email', email).eq('password', password).single();
      if (data) {
        localStorage.setItem('auth_user', JSON.stringify({ id: data.id, role: data.role }));
        return { success: true, user: data };
      }
      return { success: false, error: "Invalid credentials." };
    }
    const data = await this.loadData();
    const user = data.users.find(u => u.email === email && u.password === password);
    if (user) {
      localStorage.setItem('auth_user', JSON.stringify({ id: user.id, role: user.role }));
      return { success: true, user };
    }
    return { success: false, error: "Invalid credentials." };
  },

  async registerUser(name, email, password) {
    if (supabase) {
      const { data: existing } = await supabase.from('profiles').select('id').eq('email', email).single();
      if (existing) return { success: false, error: "Email already registered" };
      const { data, error } = await supabase.from('profiles').insert([{ email, password, name, role: 'user' }]).select().single();
      if (error) return { success: false, error: error.message };
      localStorage.setItem('auth_user', JSON.stringify({ id: data.id, role: data.role }));
      return { success: true, user: data };
    }
    const data = await this.loadData();
    if (data.users.find(u => u.email === email)) return { success: false, error: "Email registered" };
    const newUser = { id: "u_" + Date.now(), email, password, role: "user", name, scores: [], winnings: 0, pendingVerification: null };
    data.users.push(newUser);
    this.saveData(data);
    localStorage.setItem('auth_user', JSON.stringify({ id: newUser.id, role: newUser.role }));
    return { success: true, user: newUser };
  },

  async registerAdmin(name, email, password) {
    if (supabase) {
      const { data, error } = await supabase.from('profiles').insert([{ email, password, name, role: 'admin' }]).select().single();
      if (error) return { success: false, error: error.message };
      localStorage.setItem('auth_user', JSON.stringify({ id: data.id, role: data.role }));
      return { success: true, user: data };
    }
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
      // Optional: Fetch latest 5 scores if we were fully mapping relational
      return data;
    }
    const data = await this.loadData();
    return data.users.find(u => u.id === id);
  },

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
    if (user.scores.length > 5) user.scores = user.scores.slice(0, 5); // ONLY maintain last 5
    this.saveData(data);
    return user.scores;
  },

  async updateCharitySettings(userId, charityId, percentage) {
    if (supabase) {
      await supabase.from('profiles').update({ charity_id: charityId, charity_percentage: percentage }).eq('id', userId);
      return;
    }
    const data = await this.loadData();
    const user = data.users.find(u => u.id === userId);
    if (user) {
      user.charityId = charityId;
      user.charityPercentage = Math.max(10, Math.min(100, Number(percentage))); // Enforce min 10%
      this.saveData(data);
    }
  },

  async subscribe(userId, plan) {
    const d = new Date();
    d.setMonth(d.getMonth() + (plan === 'yearly' ? 12 : 1));
    if (supabase) {
      await supabase.from('subscriptions').upsert({ user_id: userId, plan, status: 'active', renewal_date: d.toISOString().split('T')[0] });
      return await this.getCurrentUser();
    }
    const data = await this.loadData();
    const user = data.users.find(u => u.id === userId);
    user.subscription = { status: 'active', plan, renewalDate: d.toISOString().split('T')[0] };
    this.saveData(data);
    return user;
  },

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
    return (await this.loadData()).charities;
  },

  async addCharity(charityPayload) {
    const newC = { ...charityPayload, id: "c_" + Date.now(), events: [] };
    if (supabase) {
      await supabase.from('charities').insert([newC]);
      return;
    }
    const data = await this.loadData();
    data.charities.push(newC);
    this.saveData(data);
  },

  async deleteCharity(id) {
    if (supabase) {
      await supabase.from('charities').delete().eq('id', id);
      return;
    }
    const data = await this.loadData();
    data.charities = data.charities.filter(c => c.id !== id);
    this.saveData(data);
  },

  async getDraws() {
    if (supabase) {
      const { data } = await supabase.from('draws').select('*').order('created_at', { ascending: false });
      return data || [];
    }
    return (await this.loadData()).draws;
  },

  async runDraw(logic) {
    const data = supabase ? null : await this.loadData();
    let users = [];
    if (!supabase) {
      users = data.users.filter(u => u.role === 'user' && u.subscription?.status === 'active' && u.scores?.length === 5);
    }

    // Generate 5 winning numbers (1-45) Algorithmically or Randomly
    const winningNumbers = [];
    if (logic === 'algorithmic' && users.length > 0) {
      // Mock algorithm: bias towards numbers less frequently chosen by users
      const frequencies = {};
      users.forEach(u => u.scores.forEach(s => { frequencies[s.score] = (frequencies[s.score] || 0) + 1; }));
      const sortedByRare = Object.entries(frequencies).sort((a, b) => a[1] - b[1]).map(x => Number(x[0]));
      for (let n of sortedByRare) {
        if (winningNumbers.length < 5 && n >= 1 && n <= 45 && !winningNumbers.includes(n)) winningNumbers.push(n);
      }
    }
    // Fill remaining with random
    while (winningNumbers.length < 5) {
      const r = Math.floor(Math.random() * 45) + 1;
      if (!winningNumbers.includes(r)) winningNumbers.push(r);
    }

    // Pool Logic: basic $29 active subs contribute $10 per month to the pool
    const pool = supabase ? 15000 : (data.users.filter(u => u.subscription?.status === 'active').length * 10) + 10000;

    // Distribution: 40% (5 match), 35% (4 match), 25% (3 match)
    const t5 = pool * 0.40;
    const t4 = pool * 0.35;
    const t3 = pool * 0.25;

    let totalWinners = 0;
    if (!supabase) {
      const match5 = [], match4 = [], match3 = [];
      users.forEach(u => {
        const uScores = u.scores.map(s => s.score);
        const matches = uScores.filter(n => winningNumbers.includes(n)).length;
        if (matches === 5) match5.push(u);
        else if (matches === 4) match4.push(u);
        else if (matches === 3) match3.push(u);
      });

      [match5, match4, match3].forEach((group, idx) => {
        const matchType = 5 - idx;
        const allocation = idx === 0 ? t5 : idx === 1 ? t4 : t3;
        if (group.length > 0) {
          const payout = allocation / group.length;
          group.forEach(u => {
            totalWinners++;
            u.pendingVerification = { matchLevel: matchType, amount: payout, docStatus: 'awaiting_upload' };
          });
        }
      });
      this.saveData(data);
    }

    const newDraw = {
      id: supabase ? undefined : "d_" + Date.now(),
      month: new Date().toLocaleString('default', { month: 'long', year: 'numeric' }),
      status: 'completed',
      logic,
      pool,
      winning_numbers: winningNumbers, // match SQL snake_case spec
      winners: totalWinners
    };

    if (supabase) {
      const { data: inserted } = await supabase.from('draws').insert([newDraw]).select().single();
      return inserted;
    }
    data.draws.unshift(newDraw);
    this.saveData(data);
    return newDraw;
  },

  // Verification Logic for PRD Winner Verification System
  async uploadProof(userId, rawFileMock) {
    if (supabase) return; // Normally you'd push to Supabase Storage
    const data = await this.loadData();
    const user = data.users.find(u => u.id === userId);
    if (user && user.pendingVerification) {
      user.pendingVerification.docStatus = 'pending_admin_review';
      this.saveData(data);
    }
    return user;
  },

  async verifyWinner(userId, approve) {
    if (supabase) return;
    const data = await this.loadData();
    const user = data.users.find(u => u.id === userId);
    if (user && user.pendingVerification) {
      if (approve) {
        user.winnings += user.pendingVerification.amount;
        user.pendingVerification = null;
      } else {
        user.pendingVerification.docStatus = 'rejected';
      }
      this.saveData(data);
    }
    return data.users.filter(u => u.role === 'user');
  }
};
