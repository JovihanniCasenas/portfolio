import Profile from "@/components/Profile"
import Main from "@/components/Main"

export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 md:px-12 py-12 md:py-16">
      <Profile />
      <div className="mt-16">
        <Main />
      </div>
    </main>
  )
}
