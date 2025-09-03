import Link from 'next/link'
import React from 'react'

export default function User() {
  return (
    <div>
      <h1>Dashboard users</h1>
      <ul className='mt-10'>
        <li ><Link href="/dashboard/user/1">User1</Link></li>
        <li><Link href="/dashboard/user/2">User2</Link></li>
        <li><Link href="/dashboard/user/3">User3</Link></li>
        <li><Link href="/dashboard/user/4">User4</Link></li>
      </ul>
    </div>
  )
}
