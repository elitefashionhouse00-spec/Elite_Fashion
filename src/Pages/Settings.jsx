import React, { useEffect } from 'react'
import Navbar from '../Layouts/Navbar'
import { useDispatch, useSelector } from 'react-redux'
import { userinfo2 } from '../Protocol'
import { useNavigate } from 'react-router-dom'

function Settings() {


    let data = useSelector(state => state.name1.value)
    const navigate = useNavigate()
    useEffect(() => {
        if (data == null) {
            navigate("/login")
        }
    }, [data,navigate])


    let email = JSON.parse(localStorage.getItem("user"))
    const dispatch = useDispatch()
    let logout = () => {
        localStorage.removeItem("user")
        dispatch(userinfo2(null))
    }

    return (
        <>
            <Navbar />
            <div>
                <div className="min-h-screen bg-gray-50 px-4 py-10">
                    <div className="mx-auto max-w-2xl space-y-6">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
                            <p className="mt-1 text-gray-500">Manage your account and preferences.</p>
                        </div>

                        {/* Profile */}
                        <div className="rounded-xl border border-gray-200 bg-white p-6">
                            <h2 className="text-lg font-semibold text-gray-900">Profile</h2>
                            <div className="mt-4 flex flex-wrap items-center gap-4">
                                <div className="">
                                    <p className="text-lg text-gray-500">{email}</p>
                                </div>

                            </div>
                        </div>



                        {/* Actions */}
                        <div className="flex items-center justify-end gap-3">
                            <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700" onClick={logout}>Log Out</button>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default Settings
