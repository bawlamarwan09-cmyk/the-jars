import {instagram,meta} from '../brand';
import {Story,Picks} from '../features';
const intro='Planning a birthday, office lunch or coffee break? Choose individual dessert jars, salads and breakfast jars, then send us your guest count and date for a bulk order enquiry.';
export const metadata=meta('Dessert Catering & Bulk Orders | The Jars UAE',intro,'/events','event');
export default function Events(){
 return <Story title="Jars for your event" label="Events & bulk orders" path="/events" photo="event" alt="A table of dessert jars, salads and chia" intro={intro} cta={<a className="pill" href={instagram}>Enquire on Instagram ↗</a>}>
 <section className="reading"><h2>Build your menu</h2>
 <p>For a birthday, mix <a href="/menu/dessert-jars">cakes and cheesecakes</a>. For a morning meeting, pair <a href="/menu/acai-bowls">açaí bowls</a> with <a href="/menu/chia-pudding">chia puddings</a>. For a team lunch, start with <a href="/menu/salad-jars">salad jars</a>.</p>
 <h2>What to send us</h2><p>Copy this message and fill in the details before sending it to <a href={instagram}>@the_jars_official</a>.</p>
 <blockquote>Hi The Jars! I’m planning [occasion] for [guests] in [area] on [date] at [time]. I’d like [items and quantities]. Could you confirm availability, delivery options and a total price?</blockquote>
 <p>Include any ingredient requirements. Please wait for confirmation of the delivery area, timing and quote before making plans around your order.</p></section>
 <Picks ids={['cheese','chocolate','passion']} title="For the dessert table"/>
 <div className="groups"><a href="/blog/dessert-table-ideas">Dessert tables for twelve ↗</a><a href="/blog/office-lunch-ideas">Lunch for six ↗</a><a href="/menu">Full menu ↗</a></div>
 </Story>
}
