import { useEffect, useState } from 'react'

const PHOTOS_API_URL = 'https://picsum.photos/v2/list?limit=30'
const INDIAN_NAMES = [
  'Aditya Sharma',
  'Rishabh Mehta',
  'Gautham Reddy',
  'Sangjam Kaur',
  'Priyanshi Verma',
  'Aarav Nair',
  'Ishita Rao',
  'Karan Malhotra',
  'Ananya Iyer',
  'Vivaan Bhat',
  'Sneha Kapoor',
  'Arjun Desai',
  'Meera Joshi',
  'Kabir Anand',
  'Tanya Sethi',
]

const CELEBRATION_IMAGE_URLS = [
  'https://images.pexels.com/photos/35267191/pexels-photo-35267191.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/35267190/pexels-photo-35267190.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/35267192/pexels-photo-35267192.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/33885309/pexels-photo-33885309.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/19569595/pexels-photo-19569595.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/30969851/pexels-photo-30969851.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/35267183/pexels-photo-35267183.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/20021593/pexels-photo-20021593.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/28589007/pexels-photo-28589007.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/30169489/pexels-photo-30169489.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/32842653/pexels-photo-32842653.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/35328204/pexels-photo-35328204.jpeg?auto=compress&cs=tinysrgb&w=1200',
]

function mapPhotoDetails(photos) {
  return photos.map((photo, index) => ({
    ...photo,
    author: INDIAN_NAMES[index % INDIAN_NAMES.length],
    download_url:
      CELEBRATION_IMAGE_URLS[index % CELEBRATION_IMAGE_URLS.length],
  }))
}

function useFetchPhotos() {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    async function fetchPhotos() {
      setLoading(true)
      setError('')

      try {
        const response = await fetch(PHOTOS_API_URL)

        if (!response.ok) {
          throw new Error('Failed to fetch photos. Please try again.')
        }

        const data = await response.json()

        if (isMounted) {
          setPhotos(mapPhotoDetails(data))
        }
      } catch {
        if (isMounted) {
          setError('Unable to load photos right now. Please refresh and try again.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    fetchPhotos()

    return () => {
      isMounted = false
    }
  }, [])

  return { photos, loading, error }
}

export default useFetchPhotos
