'use client'

import { useEffect, useState } from 'react'
import { StudyProvider } from '@/context/StudyContext'
import LandingPage from '@/components/LandingPage'
import Dashboard from '@/components/Dashboard'

import { useAuth } from '@clerk/nextjs'

function HomeContent() {
  const { isSignedIn, isLoaded } = useAuth()

  if (!isLoaded) return null

  return (
    <>
      {isSignedIn ? (
        <Dashboard setIsLoggedIn={() => {}} />
      ) : (
        <LandingPage setIsLoggedIn={() => {}} />
      )}
    </>
  )
}

export default function Home() {
  return (
    <StudyProvider>
      <HomeContent />
    </StudyProvider>
  )
}
