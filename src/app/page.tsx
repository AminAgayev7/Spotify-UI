"use client"
import Button from "@/components/Button";
import Card from "@/components/Card";
import { useState, useEffect } from "react";
import Player from "@/components/Player";
import Navbar from "@/components/NavBar";
import Sidebar from "@/components/Sidebar";
import SongRow from "@/components/SongRow";
import Skeleton from "@/components/Skeleton";
import ThemeSelector from "@/components/ThemeSelector";

const songs = [
  { id: 1, title: "Blinding Lights", artist: "The Weeknd", duration: "3:20", src: "https://tse2.mm.bing.net/th/id/OIP.O7y_fnZ9tMV0uqJgKcWlmwHaKe?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 2, title: "Levitating", artist: "Dua Lipa", duration: "3:23", src: "https://tse2.mm.bing.net/th/id/OIP.3dlaRteEfO4cjBmCN0xCDgHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 3, title: "Stay", artist: "Justin Bieber", duration: "2:21", src: "https://tse1.mm.bing.net/th/id/OIP.qboiKiTU-wDA45BAtBRRHAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 4, title: "Peaches", artist: "Justin Bieber", duration: "3:18", src: "https://tse3.mm.bing.net/th/id/OIP.-ZyMUfHvryR9XU_gvxvCwgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 5, title: "Good 4 U", artist: "Olivia Rodrigo", duration: "2:58", src: "https://tse4.mm.bing.net/th/id/OIP.CwuhqXvuqo5r1_LwTwdh8AAAAA?rs=1&pid=ImgDetMain&o=7&rm=3" },
];

export default function Home() {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeSong, setActiveSong] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      <Navbar open={open} setOpen={setOpen} />


      <div className="flex flex-1 pt-14 pb-20">
        <Sidebar open={open} />
        
        <main className="flex-1 flex flex-col gap-8 p-4 sm:p-6 overflow-auto min-w-0">
          
          <h1
            className="text-2xl sm:text-3xl font-bold animate-fadeIn text-center"
            style={{ color: "var(--text-primary)" }}
          >
            Good evening!
          </h1>
          <ThemeSelector />

          <div className="flex flex-wrap gap-3 animate-fadeIn delay-200 justify-center">
            <Button label="Primary" variant="primary" />
            <Button label="Secondary" variant="secondary" />
            <Button label="Ghost" variant="ghost" />
            
          </div>
          
          <section>
            <h2
              className="text-lg sm:text-xl font-bold mb-4 animate-fadeIn delay-200"
              style={{ color: "var(--text-primary)" }}
            >
              Playlists
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {isLoading ? (
                <Skeleton count={3} />
              ) : (
                <>
                  <Card title="Liked Songs" subtitle="234 songs" delay={0} src={`https://cdn.printerval.com/unsafe/960x960/asset/11561d0c0b010b0c190c111b561b1715574a4a4b40404e4c4e570a5711145741494c4f1a48574d404b4a4d484c4f484d571114271e0d1414001e0d1414564d404b4a4d484c4f484d271a190b145612081f`} />
                  <Card title="Chill Vibes" subtitle="45 songs" delay={100} src={`https://i.ytimg.com/vi/rO_9A6Ttk34/maxresdefault.jpg`} />
                  <Card title="Workout Mix" subtitle="67 songs" delay={200} src={`https://i.ytimg.com/vi/ld8nm6rcOm0/maxresdefault.jpg`} />
                  <Card title="Late Night" subtitle="23 songs" delay={300} src={`https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da84ef2bbe387942826a2d9589b6`} />
                  <Card title="Top Hits" subtitle="89 songs" delay={400} src={`https://i.scdn.co/image/ab67616d0000b273ccdd73844ae68afedc151c4d`} />

                </>
              )}
            </div>
          </section>

          <section>
            <h2
              className="text-lg sm:text-xl font-bold mb-4 animate-fadeIn delay-300"
              style={{ color: "var(--text-primary)" }}
            >
              Trending Songs
            </h2>
            <div className="flex flex-col">
              {songs.map((song) => (
                <SongRow
                  key={song.id}
                  index={song.id}
                  title={song.title}
                  artist={song.artist}
                  duration={song.duration}
                  isActive={song.id === activeSong}
                  onPlay={() => setActiveSong(song.id)}
                  src={song.src}
                />
              ))}
            </div>
          </section>

        </main>
      </div>

      <Player />
    </div>
  );
}
