import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const LandingPage = () => {
  const heroImgRef = useRef(null);

  // Scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Subtle parallax on hero image
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (heroImgRef.current) {
        const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
        heroImgRef.current.style.transform = `scale(1.05) translate(${moveX}px, ${moveY}px)`;
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="bg-surface min-h-screen text-on-surface overflow-x-hidden">
      <Navbar />

      {/* ───── Hero Section ───── */}
      <section className="relative min-h-[90vh] flex items-center pt-20 px-6 md:px-16">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5 z-10">
            <span className="font-label-md text-primary tracking-widest uppercase mb-4 block">
              Wellness Refined
            </span>
            <h1 className="font-display-lg md:text-[64px] md:leading-[1.1] mb-6 text-on-surface">
              The Human Element.
            </h1>
            <p className="font-body-lg text-on-surface-variant mb-10 max-w-md">
              AI that understands your body, not just your data. AURA AI creates a serene path
              to wellness through empathy and precision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/login"
                className="bg-primary text-on-primary px-8 py-4 rounded-lg font-label-md no-underline hover:shadow-lg transition-all text-center"
              >
                Begin Your Journey
              </Link>
              <a
                href="#philosophy"
                className="border border-outline text-on-surface px-8 py-4 rounded-lg font-label-md no-underline hover:bg-surface-container transition-all text-center"
              >
                Our Philosophy
              </a>
            </div>
          </div>

          <div className="md:col-span-7 relative h-[500px] md:h-[700px] rounded-2xl overflow-hidden organic-shadow">
            <img
              ref={heroImgRef}
              alt="Wellness Practice"
              className="w-full h-full object-cover transition-transform duration-100"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7g0uGly3uJUyNa8LrTd_stlTE4tppjlOthxJ1TegD2j-GyrKZCyRTFz8TZiwfCIbnrw2qN2EqMoAoi-oWkIRLg29-et9J27mvYSHKdEJSfi_1bf4QhpcDJKbjke6N03ZRmP8WVelZrDQ2jV7J99kaNeKcDg2nQl4-GmQh5DTcos6IbO6Itx3sN4YK202kuZkUKFdOdqG-OFE9mOMKw3am39zco4Gwg6i1XSY3dKoC_cew2ZD7ZZIW5Igq0ibXI6SULVj6y3IIUKw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
          </div>
        </div>
      </section>

      {/* ───── Philosophy Section ───── */}
      <section id="philosophy" className="py-24 px-6 md:px-16 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* Image Side */}
            <div className="order-2 md:order-1 reveal">
              <div className="aspect-[4/5] bg-white rounded-2xl p-4 organic-shadow relative overflow-hidden">
                <img
                  alt="Balance"
                  className="w-full h-full object-cover rounded-xl"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaQFpTm_kh8fIeBcj3dTV0f-jJEFDeKszSzbjIZqXC72GkEdLAMnOpXsx2WIaEv-ULiGvaJhCfW-hSAfmmcyBaTJbsT1rNC4YNpvA9Vf64f2Z4OzjIRatT1KQwDvSwSkLTxjn6Yh7XziDIN8xDPHw4Rk2vocVlfulDLGkLpHls6ryj2djNEFgVtt43gqMJ_hR8MRoqebQQWSMfB_gYb1vseClduELy05JgGg0e9CgWwx2qP6GXYrf1s30mXka_11eTkqm2FEZjFS8"
                />
                <div className="absolute bottom-10 -right-8 bg-secondary-container p-6 rounded-xl organic-shadow max-w-[200px]">
                  <p className="font-headline-md text-on-secondary-container">98%</p>
                  <p className="font-caption text-on-secondary-container/80">
                    User reported increase in mindful consistency.
                  </p>
                </div>
              </div>
            </div>

            {/* Text Side */}
            <div className="order-1 md:order-2 reveal">
              <h2 className="font-headline-lg mb-6">Our Philosophy</h2>
              <p className="font-body-lg text-on-surface-variant mb-8">
                We believe technology should disappear into the background of your life. AURA AI
                isn't here to bark commands; it's here to observe, learn, and gently guide your
                movement based on the unique biomechanics of your body.
              </p>
              <ul className="space-y-6 list-none p-0 m-0">
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary">vibration</span>
                  <div>
                    <h4 className="font-label-md text-on-surface">Tactile Intelligence</h4>
                    <p className="font-body-md text-on-surface-variant">
                      Movement cues that feel like a gentle tap from a master instructor.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-primary">self_improvement</span>
                  <div>
                    <h4 className="font-label-md text-on-surface">Digital Sanctuary</h4>
                    <p className="font-body-md text-on-surface-variant">
                      A screen-free interface that prioritizes your presence in the moment.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ───── Integrated Intelligence Bento Grid ───── */}
      <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <h2 className="font-headline-lg mb-4">Integrated Intelligence</h2>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Seamlessly bridging the gap between digital precision and human intuition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Organic Intelligence Card */}
          <div className="md:col-span-8 bg-white p-8 md:p-12 rounded-2xl organic-shadow flex flex-col md:flex-row gap-8 items-center reveal card-hover">
            <div className="flex-1">
              <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full font-label-md text-xs mb-4 inline-block">
                POSE DETECTION
              </span>
              <h3 className="font-headline-md mb-4">Organic Intelligence</h3>
              <p className="font-body-md text-on-surface-variant mb-6">
                Our proprietary computer vision goes beyond simple tracking. It understands the
                nuances of your joint angles and muscle engagement, offering corrections that
                prevent injury and optimize results in real-time.
              </p>
              <Link
                to="/analyzer"
                className="text-primary font-label-md flex items-center gap-2 hover:gap-3 transition-all no-underline"
              >
                Explore Technology{' '}
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
            </div>
            <div className="flex-1 h-64 md:h-full w-full rounded-xl overflow-hidden">
              <img
                alt="Pose Detection"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQdBaDAozfQhOZzrbTQIg_iFmhNgSOam8id_ShAy9lz0FTqGIiISrhMPv68usaoK-ENGJoOO1KE6I8GfrVuuy-lzt9RM_xGHl5aplDq6ANIuLTXU9AimO0rklB2FsSMvpn3RvQx8sVE_SBQsJVM9U5dgS11MNfBWvPdeVUzsSPRA-WtkTBkYqpbkRT1pTE2YA7Wxk842o29MfQ7rrV20SY467Jw4FpZ4H37oOSvhwmUzEonrixvzQ45RXEHUT0BRkB1II0P-UEjfs"
              />
            </div>
          </div>

          {/* Mindful Reflection Card */}
          <div className="md:col-span-4 bg-tertiary-fixed p-8 md:p-10 rounded-2xl organic-shadow flex flex-col reveal card-hover">
            <span className="bg-white/50 text-on-tertiary-fixed px-3 py-1 rounded-full font-label-md text-xs mb-4 self-start">
              JOURNAL
            </span>
            <h3 className="font-headline-md mb-4 text-on-tertiary-fixed">Mindful Reflection</h3>
            <p className="font-body-md text-on-tertiary-fixed-variant mb-8">
              True wellness starts within. Our integrated journal helps you track your mental 
              state and emotional equilibrium alongside your physical progress.
            </p>
            <div className="mt-auto pt-8 border-t border-tertiary-container/30">
              <Link to="/journal" className="text-primary font-label-md flex items-center gap-2 hover:gap-3 transition-all no-underline">
                Start Writing{' '}
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
            </div>
          </div>

          {/* Vitals Sync Mini Card */}
          <div className="md:col-span-4 bg-surface-container-highest p-8 rounded-2xl organic-shadow reveal card-hover">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-6 organic-shadow">
              <span className="material-symbols-outlined text-primary">monitor_heart</span>
            </div>
            <h4 className="font-headline-md mb-2">Vitals Sync</h4>
            <p className="font-body-md text-on-surface-variant">
              Continuous monitoring that adapts your training plan to your daily stress levels.
            </p>
          </div>

          {/* Visual Content */}
          <div className="md:col-span-8 h-64 md:h-80 rounded-2xl overflow-hidden organic-shadow reveal card-hover">
            <img
              alt="Nutrition Essentials"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTvAqKk2PL7Tz2NaODFhiDF-xo-dOgxpRl5FhqFjwa19v_EJkYDtib7hHM1Xkr3Vq9Wt2h5sOevZcxyR1JzUFhutNVbIDWueg8T94z46Zm5T1qoU-R_4oG-lSgtGv_p18_V8aMpJVIos_ala-Dm8MHndqJvwxDotX7GdAUjaP-hWJhVDC_n4uxEAtgyJ9qVNPyjbsJf7WxTyYonkdrbDjxGXoZKTkTRIfRwD7UzHSR1SmyEgz469hWT3pyaLig8orpjPX5cBDOCnM"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
