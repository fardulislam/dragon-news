import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Component/Header';
import Latestnews from '../Component/Latestnews';
import Navber from '../Component/navber';
import AsideLeft from '../Component/HomeLayout/AsideLeft';
import RightAside from '../Component/HomeLayout/RightAside';

const HomeLayout = () => {
    return (
        <div>
            <header>
                <Header></Header>
                <section className='w-11/12 mx-auto my-3'>
                    <Latestnews></Latestnews>
                </section>
                <nav className='w-11/12 mx-auto'>
                    <Navber></Navber>
                </nav>
            </header>
            <main className='w-11/12 mx-auto my-3 grid grid-cols-12 gap-5'>
                <aside className='col-span-3'>
                    <AsideLeft></AsideLeft>
                </aside>
                <section className='main col-span-6'>
                    <Outlet></Outlet>
                </section>
                <aside className='col-span-3'>
                    <RightAside></RightAside>
                </aside>
            </main>
        </div>
    );
};

export default HomeLayout;