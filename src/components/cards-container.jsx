import { Card } from './card'

import IconSupervisor from '../assets/images/icon-supervisor.svg'
import IconTeamBuilder from '../assets/images/icon-team-builder.svg'
import IconKarma from '../assets/images/icon-karma.svg'
import IconCalculator from '../assets/images/icon-calculator.svg'

export const CardsContainer = () => {
  
    const Services = [
        {
            id: 1,
            title: 'Supervisor',
            description: 'Monitors activity to identify project roadblocks',
            img: IconSupervisor,
            color: 'bg-Cyan'
        },
        {
            id: 2,
            title: 'Team Builder',
            description: 'Scans our talent network to create the optimal team for your project',
            img: IconTeamBuilder,
            color: 'bg-Red'
        },
        {
            id: 3,
            title: 'Karma',
            description: 'Regularly evaluates our talent to ensure quality',
            img: IconKarma,
            color: 'bg-Orange'
        },
        {
            id: 4,
            title: 'Calculator',
            description: 'Uses data from past projects to provide better delivery estimates',
            img: IconCalculator,
            color: 'bg-Blue'
        },
    ]
  
    return (
        <section className='flex flex-col gap-6 xl:flex-row xl:items-center xl:gap-[30px]'>        
            <Card {...Services [0]} />
            <div className='flex flex-col gap-6 xl:gap-[30px]'>
                <Card {...Services [1]} />
                <Card {...Services [2]} />
            </div>
            <Card {...Services [3]} />
        </section>
    )
}
