-- RUN THIS IN YOUR SUPABASE SQL EDITOR --

create extension if not exists "pgcrypto";

-- CHARITIES TABLE
create table charities (
    id uuid default gen_random_uuid() primary key,
    name text not null,
    description text,
    long_description text,
    category text,
    impact text,
    image text,
    events jsonb default '[]'::jsonb
);

-- PROFILES (Users and Admins) replacing local storage mock lists
create table profiles (
    id uuid default gen_random_uuid() primary key,
    email text unique not null,
    password text not null,
    name text,
    role text default 'user',
    charity_id uuid references charities(id) on delete set null,
    charity_percentage numeric default 10,
    winnings numeric default 0,
    created_at timestamp with time zone default timezone('utc'::text, now())
);

-- SUBSCRIPTIONS
create table subscriptions (
    id uuid default gen_random_uuid() primary key,
    user_id uuid references profiles(id) on delete cascade unique,
    plan text not null,
    status text default 'active',
    renewal_date date
);

-- SCORES
create table scores (
    id uuid default gen_random_uuid() primary key,
    user_id uuid references profiles(id) on delete cascade,
    score numeric not null,
    date date default CURRENT_DATE,
    created_at timestamp with time zone default timezone('utc'::text, now())
);

-- DRAWS
create table draws (
    id uuid default gen_random_uuid() primary key,
    month text not null,
    logic text,
    status text default 'completed',
    pool numeric,
    winning_numbers jsonb,
    winners integer,
    created_at timestamp with time zone default timezone('utc'::text, now())
);

-- SEED DATA
insert into charities (name, description, long_description, category, impact, image, events) values
('Green Fairways Foundation', 'Supporting young athletes to access premium golf facilities.', 'Green Fairways believes that every child, regardless of socio-economic background, deserves the chance to play golf. We provide equipment, elite coaching, and course access to underrepresented youth globally.', 'Sports', '500+ children supported', 'https://images.unsplash.com/photo-1593111774240-d5def4078832?auto=format&fit=crop&q=80&w=800', '["Annual Charity Drive - June", "Youth Golf Clinic - August"]'),
('Tee Off For Tomorrow', 'Providing scholarships for college golfers.', 'We provide comprehensive college scholarships for exceptional young golfers who demonstrate both athletic talent and academic excellence. Your donation funds their tuition and sports equipment.', 'Education', '50+ full scholarships awarded', 'https://images.unsplash.com/photo-1535136104956-611ffc91b8d2?auto=format&fit=crop&q=80&w=800', '["Masters Weekend Fundraiser", "Alumni Tournament"]'),
('Putt For Life', 'Funding cancer research through the sport we love.', 'Putt For Life partners with leading medical research organizations to fund breakthrough cancer treatments. Every swing helps us get closer to a cure. We host nationwide tournaments dedicated to fundraising.', 'Health', '$2M+ raised for research', 'https://images.unsplash.com/photo-1587304192372-ddce7a86f916?auto=format&fit=crop&q=80&w=800', '["Drive Out Cancer Tournament - October"]'),
('Eco Links', 'Transforming courses into sustainable, eco habitats.', 'We work directly with golf course architects and managers to implement sustainable practices, drastically reduce water usage, and promote local wildlife conservation on golf properties.', 'Environment', '100+ courses certified green', 'https://images.unsplash.com/photo-1542330952-32a51f0ab95f?auto=format&fit=crop&q=80&w=800', '["Green Course Certification Workshop"]');

insert into profiles (email, password, name, role) values
('admin@heroes.com', 'admin', 'System Admin', 'admin');
