import type { CSSProperties } from 'react';

/** accountants: team of four: portraits, names and what each looks after (animation: scene:people-settle) */
export default function People() {
  return (
    <section id="people" className="people" data-8b-section="accountants">
      <div className="wrap">
        <div className="pp-head grid">
          <span className="m-rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0s" } as CSSProperties} />
          {" "}
          <h2 className="m-text-3">Four accountants. You will know one of them well.</h2>
          <p className="m-text">Every client has one named accountant and a second who knows the file when the first is on holiday. All four are chartered, and all four answer the phone.</p>
        </div>
        <ul className="pp-grid" data-8b-items=":scope > .pp-person">
          <li className="pp-person" style={{ '--people-li-pp-person-translate-from': "22.959vw", '--people-li-pp-person-translate-from-2': "12%", '--people-li-pp-person-rotate-from': "-7deg" } as CSSProperties}>
            <figure className="pp-photo m-photo">
              <img className="m-photo__img" src="https://images.unsplash.com/photo-1762341104634-998bbee0ccba?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHByb2Zlc3Npb25hbCUyMHdvbWFuJTIwcG9ydHJhaXQlMjBvZmZpY2V8ZW58MXwxfHx8MTc5MTM2NTUyNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=350&amp;q=60" alt="Hana Okafor at her desk" width="4000" height="6000" loading="lazy" />
            </figure>
            <h3 className="m-text-4">Hana Okafor</h3>
            <p className="m-text-6 pp-role">Founder. Bakeries, cafés and restaurants, and anyone who sells by the plate.</p>
          </li>
          <li className="pp-person" style={{ '--people-li-pp-person-translate-from': "7.653vw", '--people-li-pp-person-translate-from-2': "-12%", '--people-li-pp-person-rotate-from': "5deg" } as CSSProperties}>
            <figure className="pp-photo m-photo">
              <img className="m-photo__img" src="https://images.unsplash.com/photo-1676989859871-150f3579862a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bWFuJTIwcG9ydHJhaXQlMjBvZmZpY2UlMjBjYXN1YWx8ZW58MXwxfHx8MTc5MTM2NTUyNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=340&amp;q=60" alt="Daniel Price with his arms folded" width="1885" height="2827" loading="lazy" />
            </figure>
            <h3 className="m-text-4">Daniel Price</h3>
            <p className="m-text-6 pp-role">Trades: electricians, builders, mechanics and the vans they run.</p>
          </li>
          <li className="pp-person" style={{ '--people-li-pp-person-translate-from': "-7.653vw", '--people-li-pp-person-translate-from-2': "12%", '--people-li-pp-person-rotate-from': "-4deg" } as CSSProperties}>
            <figure className="pp-photo m-photo">
              <img className="m-photo__img" src="https://images.unsplash.com/photo-1762341124796-530c0085f7d8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHByb2Zlc3Npb25hbCUyMHdvbWFuJTIwcG9ydHJhaXQlMjBvZmZpY2V8ZW58MXwxfHx8MTc5MTM2NTUyNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=330&amp;q=60" alt="Sofia Marin seated in an office chair" width="4000" height="6000" loading="lazy" />
            </figure>
            <h3 className="m-text-4">Sofia Marin</h3>
            <p className="m-text-6 pp-role">Payroll and pensions, from the first employee to the fortieth.</p>
          </li>
          <li className="pp-person" style={{ '--people-li-pp-person-translate-from': "-22.959vw", '--people-li-pp-person-translate-from-2': "-12%", '--people-li-pp-person-rotate-from': "8deg" } as CSSProperties}>
            <figure className="pp-photo m-photo">
              <img className="m-photo__img" src="https://images.unsplash.com/photo-1664871475935-39a9b861514f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8bWFuJTIwcG9ydHJhaXQlMjBvZmZpY2UlMjBjYXN1YWx8ZW58MXwxfHx8MTc5MTM2NTUyNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=350&amp;q=60" alt="Karim Haddad looking at the camera" width="3712" height="5568" loading="lazy" />
            </figure>
            <h3 className="m-text-4">Karim Haddad</h3>
            <p className="m-text-6 pp-role">Sole traders and freelancers, Self Assessment and the new quarterly updates.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
