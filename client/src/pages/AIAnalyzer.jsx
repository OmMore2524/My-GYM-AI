import React, { useRef, useEffect, useState } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import MobileNav from '../components/MobileNav';

const AIAnalyzer = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [exercise, setExercise] = useState('bicep_curl');
  const [stats, setStats] = useState({ count: 0, stage: '-', accuracy: 0 });
  const [processedFrame, setProcessedFrame] = useState(null);
  const [error, setError] = useState(null);

  const startVideo = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCapturing(true);
      }
    } catch (err) {
      setError("Camera access denied. Please enable camera permissions.");
      console.error(err);
    }
  };

  const stopVideo = () => {
    const stream = videoRef.current?.srcObject;
    const tracks = stream?.getTracks();
    tracks?.forEach(track => track.stop());
    setIsCapturing(false);
    setProcessedFrame(null);
  };

  const processFrame = async () => {
    if (!isCapturing || !videoRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    const context = canvas.getContext('2d');

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    const frame = canvas.toDataURL('image/jpeg', 0.5);

    try {
      const response = await axios.post('http://localhost:5001/api/detection/process-frame', {
        frame,
        exercise
      });

      setStats({
        count: response.data.count,
        stage: response.data.stage,
        accuracy: response.data.accuracy
      });
      setProcessedFrame(response.data.processed_frame);
    } catch (err) {
      console.error("Frame processing error:", err);
    }

    if (isCapturing) {
      setTimeout(processFrame, 100); // Process approx 10 frames per second
    }
  };

  useEffect(() => {
    if (isCapturing) {
      processFrame();
    }
  }, [isCapturing, exercise]);

  const resetCounter = async () => {
    try {
      await axios.post('http://localhost:5001/api/detection/reset-counter');
      setStats({ count: 0, stage: '-', accuracy: 0 });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex bg-background text-on-background min-h-screen">
      <Sidebar />

      <main className="md:ml-64 flex-1 p-5 md:p-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="font-headline-lg text-on-surface mb-1">AI Workout Analyzer</h1>
            <p className="font-body-md text-on-surface-variant">
              Position yourself clearly in the frame for best results.
            </p>
          </div>

          <div className="flex gap-4">
            <select
              className="bg-surface-container-low border border-outline-variant px-4 py-2 rounded-xl outline-none font-body-md text-on-surface focus:border-primary transition-all"
              value={exercise}
              onChange={(e) => setExercise(e.target.value)}
            >
              <option value="bicep_curl">Bicep Curls</option>
              <option value="squat">Squats</option>
              <option value="push_up">Pushups</option>
            </select>
            <button
              onClick={resetCounter}
              className="p-2 bg-white border border-outline-variant rounded-xl hover:bg-surface-container-high transition-colors organic-shadow"
            >
              <span className="material-symbols-outlined text-on-surface-variant">refresh</span>
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* ── Main Video Area ── */}
          <div className="lg:col-span-3 space-y-6">
            <div className="relative aspect-video bg-white rounded-2xl organic-shadow overflow-hidden flex items-center justify-center border border-surface-container-high">
              {!isCapturing && !processedFrame && (
                <div className="text-center">
                  <div className="w-20 h-20 bg-primary-fixed rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="material-symbols-outlined text-primary text-[40px]">
                      videocam
                    </span>
                  </div>
                  <button
                    onClick={startVideo}
                    className="px-8 py-3 bg-primary text-on-primary font-label-md rounded-xl hover:opacity-90 transition-all"
                  >
                    Start Camera
                  </button>
                  {error && <p className="text-error mt-4 font-caption">{error}</p>}
                </div>
              )}

              {isCapturing && (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className={`w-full h-full object-cover ${processedFrame ? 'hidden' : 'block'}`}
                />
              )}

              {processedFrame && (
                <img src={processedFrame} alt="Processed Frame" className="w-full h-full object-cover" />
              )}

              {isCapturing && (
                <div className="absolute top-6 left-6 flex gap-3">
                  <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full border border-outline-variant flex items-center gap-2">
                    <div className="w-2 h-2 bg-error rounded-full animate-pulse" />
                    <span className="font-label-md uppercase tracking-widest text-on-surface">
                      Live
                    </span>
                  </div>
                </div>
              )}

              <canvas ref={canvasRef} className="hidden" />
            </div>

            <div className="flex gap-4">
              <button
                onClick={isCapturing ? stopVideo : startVideo}
                className={`flex-1 py-4 rounded-xl font-label-md transition-all ${
                  isCapturing
                    ? 'bg-error-container text-on-error-container border border-error/20'
                    : 'bg-primary text-on-primary'
                }`}
              >
                {isCapturing ? 'Stop Session' : 'Start Session'}
              </button>
            </div>
          </div>

          {/* ── Stats Panel ── */}
          <div className="space-y-6">
            {/* Rep Count */}
            <div className="bg-white p-8 rounded-2xl organic-shadow text-center card-hover">
              <p className="font-label-md text-on-surface-variant uppercase tracking-widest mb-2">
                Rep Count
              </p>
              <h2 className="text-7xl font-bold text-primary mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                {stats.count}
              </h2>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-low rounded-full font-caption text-on-surface-variant">
                {stats.stage === 'up' ? 'Moving Up' : stats.stage === 'down' ? 'Moving Down' : 'Ready'}
              </div>
            </div>

            {/* Real-time Feedback */}
            <div className="bg-white p-8 rounded-2xl organic-shadow card-hover">
              <h3 className="font-label-md mb-6 flex items-center gap-2 text-on-surface">
                <span className="material-symbols-outlined text-primary text-[20px]">verified</span>
                Real-time Feedback
              </h3>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-surface-container-low">
                  <p className="font-caption text-on-surface-variant mb-1">Form Accuracy</p>
                  <div className="flex justify-between items-end">
                    <span className="font-headline-md text-on-surface">{stats.accuracy}%</span>
                    <span className="font-caption text-primary font-semibold mb-1">
                      {stats.accuracy >= 80 ? 'Perfect' : 'Needs Work'}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-surface-container rounded-full mt-3 overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-300"
                      style={{ width: `${stats.accuracy}%` }}
                    />
                  </div>
                </div>

                {stats.accuracy < 80 && stats.count > 0 && (
                  <div className="p-4 rounded-xl bg-error-container/30 border border-error/20 flex gap-3">
                    <span className="material-symbols-outlined text-error shrink-0 text-[20px]">
                      warning
                    </span>
                    <p className="font-caption text-on-error-container leading-relaxed">
                      Your elbow position is inconsistent. Keep it tucked to your side for
                      better isolation.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <MobileNav />
    </div>
  );
};

export default AIAnalyzer;
