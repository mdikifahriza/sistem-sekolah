
import React, { useState } from 'react';
import { Database, Shield, Layout, Code, Terminal, Server } from 'lucide-react';

const SystemDesign: React.FC = () => {
  const [activeSection, setActiveSection] = useState('architecture');

  const architectureMd = `
### 1. High-Level Architecture
- **Tenant Isolation**: Multi-tenancy achieved via shared database with \`school_id\` discriminators. Row-Level Security (RLS) policies at the DB level ensure strict isolation.
- **Frontend**: Next.js 14+ App Router, TypeScript, Tailwind CSS, Lucide Icons.
- **Backend**: Server Actions and API routes (Next.js), hosted on Vercel.
- **Database**: PostgreSQL (Neon Serverless), utilizing connection pooling for high concurrency.
- **State Management**: React Context / Hooks for UI state; SWR/React Query for data fetching.

### 2. Multi-Tenant Strategy
- Single Database, many schemas/tables.
- **Tenant Context**: Determined by domain or logged-in user session metadata.
- **Data Flow**:
  1. Client sends request with JWT containing \`school_id\`.
  2. Middleware validates session.
  3. Server functions inject \`WHERE school_id = ?\` into all queries.
  `;

  const databaseSql = `
-- SCHOOLS (TENANTS)
CREATE TABLE schools (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    subdomain VARCHAR(50) UNIQUE,
    address TEXT,
    config JSONB DEFAULT '{}', -- Modular features toggle
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- USERS
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID REFERENCES schools(id) ON DELETE CASCADE,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    full_name VARCHAR(255),
    role VARCHAR(50) CHECK (role IN ('SUPER_ADMIN', 'SCHOOL_ADMIN', 'TEACHER', 'STUDENT', 'PARENT', 'FINANCE')),
    status VARCHAR(20) DEFAULT 'active'
);

-- ACADEMICS
CREATE TABLE classes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID REFERENCES schools(id),
    name VARCHAR(50) NOT NULL,
    level VARCHAR(20), -- SD, SMP, SMA
    teacher_id UUID REFERENCES users(id)
);

CREATE TABLE exam_questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID REFERENCES schools(id),
    subject_id UUID,
    content JSONB NOT NULL, -- {type: 'mcq', text: '...', options: [], answer: 0}
    difficulty INT DEFAULT 1
);

-- FINANCE
CREATE TABLE invoices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID REFERENCES schools(id),
    student_id UUID REFERENCES users(id),
    amount DECIMAL(15,2) NOT NULL,
    status VARCHAR(20) DEFAULT 'unpaid',
    due_date DATE
);
  `;

  const envExample = `
# DATABASE
DATABASE_URL="postgres://user:pass@neon-host:5432/edunexus?sslmode=require"

# AUTH
JWT_SECRET="your-super-secret-256-bit-key"
NEXTAUTH_URL="http://localhost:3000"

# STORAGE (S3 Compatible)
STORAGE_ENDPOINT="s3.region.amazonaws.com"
STORAGE_ACCESS_KEY="AKIA..."
STORAGE_SECRET_KEY="SK..."
STORAGE_BUCKET="edunexus-files"

# PAYMENTS
XENDIT_SECRET_KEY="xnd_..."
STRIPE_SECRET_KEY="sk_test_..."
  `;

  return (
    <div className="flex gap-8 h-full">
      <div className="w-64 space-y-2 shrink-0">
        {[
          { id: 'architecture', label: 'Architecture', icon: Layout },
          { id: 'database', label: 'SQL Schema', icon: Database },
          { id: 'security', label: 'Security & RBAC', icon: Shield },
          { id: 'api', label: 'API Structure', icon: Terminal },
          { id: 'env', label: '.env.local', icon: Server },
        ].map(item => (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id)}
            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
              activeSection === item.id 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <item.icon size={18} />
            <span className="font-semibold text-sm">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="flex-1 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm overflow-y-auto">
        {activeSection === 'architecture' && (
          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">System Overview</h2>
            <div className="bg-indigo-50 p-6 rounded-2xl mb-6">
              <p className="text-indigo-900 font-medium italic">
                "EduNexus is built for scale. By leveraging Neon's serverless Postgres, we can spin up 
                compute for thousands of schools instantly while keeping data isolated via 
                strict school_id discriminators."
              </p>
            </div>
            <div className="whitespace-pre-wrap font-sans text-gray-700 leading-relaxed">
              {architectureMd}
            </div>
          </div>
        )}

        {activeSection === 'database' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">SQL Database Design</h2>
            <div className="bg-gray-900 p-6 rounded-2xl overflow-x-auto">
              <pre className="text-emerald-400 font-mono text-sm leading-relaxed">
                {databaseSql}
              </pre>
            </div>
          </div>
        )}

        {activeSection === 'env' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">Environment Configuration</h2>
            <p className="text-gray-500">Essential secrets for deployment on Vercel.</p>
            <div className="bg-gray-900 p-6 rounded-2xl">
              <pre className="text-indigo-300 font-mono text-sm">
                {envExample}
              </pre>
            </div>
          </div>
        )}

        {activeSection === 'security' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Security & RBAC</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                <h4 className="font-bold text-gray-900 mb-2">Auth Flow</h4>
                <p className="text-sm text-gray-600">Stateful sessions using NextAuth.js or JWT-based stateless tokens. MFA required for Finance/Admin roles.</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                <h4 className="font-bold text-gray-900 mb-2">Audit Logging</h4>
                <p className="text-sm text-gray-600">Every mutation is logged with timestamp, user_id, action, and diff payload.</p>
              </div>
            </div>
            <div className="mt-4">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2">Role</th>
                    <th className="px-4 py-2">Permissions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="px-4 py-2 font-bold">SCHOOL_ADMIN</td>
                    <td className="px-4 py-2">full_access, manage_tenants, view_audit</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-bold">TEACHER</td>
                    <td className="px-4 py-2">manage_classes, grade_students, create_exam</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeSection === 'api' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">RESTful API Endpoints</h2>
            <div className="space-y-2">
              {[
                { method: 'POST', path: '/api/v1/auth/login', desc: 'Authenticate user' },
                { method: 'GET', path: '/api/v1/academics/classes', desc: 'List all classes in school' },
                { method: 'POST', path: '/api/v1/exams/submit', desc: 'Submit CBT exam result' },
                { method: 'PATCH', path: '/api/v1/finance/invoices/:id', desc: 'Update payment status' },
              ].map((api, i) => (
                <div key={i} className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <span className={`text-[10px] font-bold px-2 py-1 rounded ${
                    api.method === 'GET' ? 'bg-blue-100 text-blue-700' :
                    api.method === 'POST' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>{api.method}</span>
                  <code className="text-sm font-semibold text-gray-700">{api.path}</code>
                  <span className="text-xs text-gray-400 ml-auto italic">{api.desc}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SystemDesign;
