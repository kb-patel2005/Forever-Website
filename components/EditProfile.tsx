import { setUser } from '@/app/store'
import axios from 'axios'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'

export default function EditProfile() {

    const user = useSelector((state: any) => state.user.user)

    const [formData, setFormData] = useState({
        profilePic: user.profilePic,
        bio: user.bio
    })

    const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = event.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const token = localStorage.getItem("token")
        try {
            const response = await axios.put('https://foreever-backend.onrender.com/user/update', formData, {
                headers:{
                    Authorization: `Bearer ${token}`
                }
            });
            setUser(response.data.user);
            localStorage.setItem("token", response.data.token)
        } catch (err: any) {
            console.error(err)
        }
    }

    return (
        <div>
            <div>
                <section className="bg-gray-50 dark:bg-gray-900 mt-6">
                    <div className="flex flex-col items-center px-6 py-8 mx-auto md:h-screen lg:py-0">

                        <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
                            <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                                <div className='flex items-center gap-4'>
                                    <img src={formData?.profilePic} alt={user?.username ? user.username.charAt(0) : "U"} className='h-25 w-25 rounded-full' />
                                    <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                                        Profile update
                                    </h1>
                                </div>

                                <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit}>
                                   
                                    <div>
                                        <label htmlFor="bio" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Bio</label>
                                        <textarea
                                            name="bio"
                                            id="bio"
                                            value={formData.bio}
                                            onChange={handleChange}
                                            rows={4}
                                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                            placeholder="Tell us a little about yourself"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="profilePic" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Profile picture URL</label>
                                        <input
                                            type="url"
                                            name="profilePic"
                                            id="profilePic"
                                            value={formData.profilePic}
                                            onChange={handleChange}
                                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                            placeholder="https://example.com/avatar.jpg"
                                        />
                                    </div>
                                    <button type="submit" className='bg-indigo-600 px-6 py-2.5 rounded-2xl text-white'>Save changes</button>
                                    
                                </form>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    )
}
