import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { CARD, POPULAR_SERVICES, SECTION, SECTION_TITLE } from '@/constants/landing'
import { SIGNUP_PATH } from '@/constants/routes'

export function PopularServices() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    return (
        <section id='services' data-reveal className={SECTION}>
            <h2 className={`${SECTION_TITLE} mb-8`}>Popular services</h2>
            <Swiper
                modules={[A11y, Autoplay, Pagination]}
                spaceBetween={16}
                slidesPerView={1.3}
                breakpoints={{ 640: { slidesPerView: 2.5 }, 1024: { slidesPerView: 4 } }}
                autoplay={reduceMotion ? false : { delay: 3000, pauseOnMouseEnter: true }}
                pagination={{ clickable: true }}
                className='pb-10! [--swiper-pagination-bullet-inactive-color:var(--muted)] [--swiper-pagination-color:var(--primary)]'
            >
                {POPULAR_SERVICES.map(({ name, text }) => (
                    <SwiperSlide key={name}>
                        <Link to={SIGNUP_PATH} className={`${CARD} block hover:border-primary`}>
                            <h3 className='font-semibold'>{name}</h3>
                            <p className='mt-1 text-sm text-muted'>{text}</p>
                        </Link>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    )
}