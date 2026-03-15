import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
      <main className='flex px-6 bg-blue-500 flex justify-center items-center h-screen'>
        <section className='bg-blue-900 hidden'>
          <img src="/logo192.png" alt="Logo" />
        </section>
        <section className='bg-white p-10 gap-6 flex flex-col'>
          <div className='text-center'>
            <h1 className='text-4xl font-black mb-2'>Welcome to My App</h1>
            <p className='text-xl text-gray-700 mb-2'>This is a simple React app.</p>
          </div>
          <form action="">
            <label className='text-sm font-bold text-gray-700 mb-2' htmlFor="email">Email</label>
            <input className='text-sm w-full mb-4 pl-3' type="email" id="email" placeholder="Email" />
            <button className='font-bold w-full text-white bg-blue-900 py-2' type="submit">Login</button>
          </form>
        </section>
      </main>
  )
}
