import {meta,instagram} from '../brand';
import {Story,Picks} from '../features';
const intro='The idea behind The Jars is simple. Take the things we reach for at breakfast, lunch and dessert, and put each one in a jar you can carry with you.';
export const metadata=meta('Our Story | The Jars UAE',intro,'/about','story');
export default function About(){
 return <Story title="Little jar, big delight." label="Our story" path="/about" photo="story" alt="Chocolate chip cookie from The Jars" intro={intro} cta={<a href="/menu" className="pill">Explore the menu ↗</a>}>
 <section className="reading"><h2>Why a jar?</h2><p>With a strawberry cheesecake you can see how far to dip your spoon to reach the biscuit base. With a salad you can see the greens, vegetables and toppings before you tip them into a bowl. The layers tell you what’s inside.</p>
 <h2>One spoon or a whole table</h2><p>Find The Jars on <a href="/#order">Noon, Talabat or Keeta</a> and check availability at your address. For a gathering, explore <a href="/events">events and bulk orders</a> or <a href={instagram}>message our team</a>.</p></section>
 <Picks ids={['berry','salad','cheese']} title="A day in three jars"/>
 <a href="/blog" className="pill">Read the journal ↗</a></Story>
}
