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
  // Simple auth
  login(email, password) {
    const data = this.loadData();
    const user = data.users.find(u => u.email === email && u.password === password);
    if (user) {
      localStorage.setItem('auth_user', JSON.stringify({ id: user.id, role: user.role }));
      return { success: true, user };
    }
    return { success: false, error: "Invalid credentials. Try user@example.com / password123 or admin@heroes / admin" };
  },

  registerUser(name, email, password) {
    const data = this.loadData();
    if (data.users.find(u => u.email === email)) {
      return { success: false, error: "Email already registered" };
    }

    const newUser = {
      id: "u_" + Date.now().toString(),
      email,
      password,
      role: "user",
      name,
      scores: [],
      winnings: 0
    };

    data.users.push(newUser);
    this.saveData(data);

    localStorage.setItem('auth_user', JSON.stringify({ id: newUser.id, role: newUser.role }));
    return { success: true, user: newUser };
  },

  logout() {
    localStorage.removeItem('auth_user');
  },

  getCurrentUser() {
    const session = localStorage.getItem('auth_user');
    if (!session) return null;
    const { id } = JSON.parse(session);
    const data = this.loadData();
    return data.users.find(u => u.id === id);
  },

  loadData() {
    const stored = localStorage.getItem('mock_db');
    if (stored) {
      const parsed = JSON.parse(stored);
      // Force sync charities with the new schema in case old structure is in localStorage
      const initial = getInitialData();
      if (parsed.charities && !parsed.charities[0].image) {
        parsed.charities = initial.charities;
        localStorage.setItem('mock_db', JSON.stringify(parsed));
      }
      return parsed;
    }
    const initial = getInitialData();
    localStorage.setItem('mock_db', JSON.stringify(initial));
    return initial;
  },

  saveData(data) {
    localStorage.setItem('mock_db', JSON.stringify(data));
  },

  // Score management
  addScore(userId, scoreValue) {
    const data = this.loadData();
    const userIndex = data.users.findIndex(u => u.id === userId);
    if (userIndex === -1) return;

    const user = data.users[userIndex];
    if (!user.scores) user.scores = [];

    user.scores.unshift({
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      score: Number(scoreValue)
    });

    if (user.scores.length > 5) {
      user.scores = user.scores.slice(0, 5);
    }
    this.saveData(data);
    return user.scores;
  },

  // Charity Updates
  updateCharitySettings(userId, charityId, percentage) {
    const data = this.loadData();
    const user = data.users.find(u => u.id === userId);
    if (!user) return;

    user.charityId = charityId;
    user.charityPercentage = Math.max(10, Math.min(100, Number(percentage)));
    this.saveData(data);
    return user;
  },

  // Subscription
  subscribe(userId, plan) {
    const data = this.loadData();
    const user = data.users.find(u => u.id === userId);
    if (!user) return;

    const d = new Date();
    d.setMonth(d.getMonth() + (plan === 'yearly' ? 12 : 1));

    user.subscription = {
      status: 'active',
      plan,
      renewalDate: d.toISOString().split('T')[0]
    };
    this.saveData(data);
    return user;
  },

  // Admin Tools
  getAllUsers() {
    return this.loadData().users.filter(u => u.role === 'user');
  },

  getCharities() {
    return this.loadData().charities;
  },

  getDraws() {
    return this.loadData().draws;
  },

  runDraw(logic) {
    const data = this.loadData();
    const activeUsers = data.users.filter(u => u.role === 'user' && u.subscription?.status === 'active');

    // Simulate prize pool calculation
    const currentPool = activeUsers.length * 50; // Each user contributes say $50 to pool mathematically

    // Calculate draw numbers 1-45
    const winningNumbers = [];
    while (winningNumbers.length < 5) {
      const r = Math.floor(Math.random() * 45) + 1;
      if (winningNumbers.indexOf(r) === -1) winningNumbers.push(r);
    }

    const newDraw = {
      id: Date.now().toString(),
      month: new Date().toLocaleString('default', { month: 'long', year: 'numeric' }),
      status: 'completed',
      logic,
      pool: currentPool || 50000,
      winningNumbers,
      winners: Math.floor(Math.random() * 5) // Mock
    };
    data.draws.unshift(newDraw);
    this.saveData(data);
    return newDraw;
  }
};
