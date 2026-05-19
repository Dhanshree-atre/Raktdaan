import { Droplet, Users, Heart, Target } from 'lucide-react';

const About = () => {
  return (
    <div className="py-12 bg-white min-h-[calc(100vh-64px)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-red-100 rounded-full text-red-600 mb-6">
            <Droplet className="h-8 w-8" />
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-6">About RAKTDAAN</h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            RAKTDAAN is a non-profit initiative aimed at bridging the gap between blood donors and those in urgent need. 
            We believe that every healthy individual has the power to save lives, and our platform makes it easier than ever to connect heroes with patients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="card text-center p-8">
            <div className="bg-red-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-red-600">
              <Target className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Our Mission</h3>
            <p className="text-slate-600">
              To ensure that nobody loses their life due to a shortage of blood. We strive to create the largest network of voluntary blood donors.
            </p>
          </div>

          <div className="card text-center p-8">
            <div className="bg-red-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-red-600">
              <Users className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Community First</h3>
            <p className="text-slate-600">
              Built by the community, for the community. We empower local neighborhoods to support each other during medical emergencies.
            </p>
          </div>

          <div className="card text-center p-8">
            <div className="bg-red-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-red-600">
              <Heart className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Save Lives</h3>
            <p className="text-slate-600">
              One pint of blood can save up to three lives. Your contribution makes a direct and immediate impact on someone's survival.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
