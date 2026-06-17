import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, LogOut, Archive, ArrowRight } from 'lucide-react';

import { Card } from '@/components/ui/card';

import { Button } from '@/components/ui/button';

import { useAuthStore } from '@/store/authStore';

import { ROUTES } from '@/constants';

import { useReportStats } from '@/hooks/useReportStats';

import { extractDomain } from '@/utils/url';



export function ProfilePage() {

  const { user, logout } = useAuthStore();

  const { data: stats } = useReportStats();

  const navigate = useNavigate();



  const handleLogout = async () => {

    await logout();

    navigate(ROUTES.HOME);

  };



  if (!user) return null;



  const avgScore = (scores: { performance: number; seo: number; accessibility: number; security: number; bestPractices: number }) =>

    Math.round((scores.performance + scores.seo + scores.accessibility + scores.security + scores.bestPractices) / 5);



  return (

    <div className="mx-auto max-w-2xl">

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>

        <h1 className="text-3xl font-bold">Profile</h1>

        <p className="mt-2 text-text-muted">Manage your PulseIQ account</p>

      </motion.div>



      <Card className="mt-8">

        <div className="flex flex-col items-center text-center">

          {user.avatar ? (

            <img src={user.avatar} alt={user.name} className="h-24 w-24 rounded-full border-2 border-primary/30" />

          ) : (

            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-3xl font-bold">

              {user.name.charAt(0)}

            </div>

          )}

          <h2 className="mt-4 text-xl font-semibold">{user.name}</h2>

        </div>



        <div className="mt-8 space-y-4">

          <div className="flex items-center gap-3 rounded-lg bg-white/3 px-4 py-3">

            <User className="h-5 w-5 text-primary" />

            <div>

              <p className="text-xs text-text-muted">Name</p>

              <p className="font-medium">{user.name}</p>

            </div>

          </div>

          <div className="flex items-center gap-3 rounded-lg bg-white/3 px-4 py-3">

            <Mail className="h-5 w-5 text-primary" />

            <div>

              <p className="text-xs text-text-muted">Email</p>

              <p className="font-medium">{user.email}</p>

            </div>

          </div>

          <div className="flex items-center gap-3 rounded-lg bg-white/3 px-4 py-3">

            <Archive className="h-5 w-5 text-primary" />

            <div>

              <p className="text-xs text-text-muted">Saved Reports</p>

              <p className="font-medium">{stats?.completed ?? 0} reports in your library</p>

            </div>

          </div>

        </div>



        <Button variant="outline" className="mt-8 w-full text-red-400 border-red-400/30 hover:bg-red-400/10" onClick={handleLogout}>

          <LogOut className="h-4 w-4" />

          Sign Out

        </Button>

      </Card>



      {stats && stats.recent.length > 0 && (

        <Card className="mt-6">

          <div className="mb-4 flex items-center justify-between">

            <h3 className="font-semibold">Recent Reports</h3>

            <Link to={ROUTES.HISTORY} className="flex items-center gap-1 text-sm text-primary hover:underline">

              View all

              <ArrowRight className="h-3.5 w-3.5" />

            </Link>

          </div>

          <div className="space-y-3">

            {stats.recent.map((report) => (

              <Link

                key={report._id}

                to={`${ROUTES.REPORT}/${report._id}`}

                className="flex items-center justify-between rounded-lg bg-white/3 px-4 py-3 transition-colors hover:bg-primary/10"

              >

                <div>

                  <p className="font-medium">{extractDomain(report.url)}</p>

                  <p className="text-xs text-text-muted">

                    {new Date(report.createdAt).toLocaleDateString()}

                  </p>

                </div>

                <span className="text-lg font-bold text-primary">{avgScore(report.scores)}</span>

              </Link>

            ))}

          </div>

        </Card>

      )}

    </div>

  );

}


