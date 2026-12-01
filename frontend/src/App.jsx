
import { useEffect, useState } from 'react'

function App() {

    const [message, setMessage] = useState('Verbinde mit Backend...')

    useEffect(() => {

        fetch('/api/test')
            .then(response => response.json())
            .then(data => {
                setMessage(data.message)
            })
            .catch(error => {
                console.error(error)
                setMessage('Verbindung fehlgeschlagen!')
            })

    }, [])

    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100">

            <h1 className="text-3xl font-bold mb-4">
                Event Board
            </h1>

            <p className="text-lg text-green-700">
                {message}
            </p>

        </main>
    )
}

export default App
