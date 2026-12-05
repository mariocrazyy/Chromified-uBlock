/*******************************************************************************

    Chromified uBlock - a comprehensive, efficient content blocker
    Copyright (C) 2014-present Raymond Hill

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this program.  If not, see {http://www.gnu.org/licenses/}.
*/

import { i18n$ } from './i18n.js';

/******************************************************************************/

const list = document.querySelector('#blockedDomains');
const empty = document.querySelector('#blockedDomainsEmpty');

const render = async ( ) => {
    const domains = await vAPI.messaging.send('dashboard', {
        what: 'getMostBlockedDomains',
    });

    if ( Array.isArray(domains) === false ) {
        throw new TypeError('Invalid response for most blocked domains');
    }

    list.replaceChildren();
    empty.hidden = domains.length !== 0;
    if ( domains.length === 0 ) { return; }

    for ( const { domain, count } of domains ) {
        const item = document.createElement('li');
        const label = document.createElement('span');
        const value = document.createElement('span');
        label.textContent = domain;
        value.textContent = i18n$('blockedDomainsCount')
            .replace('{{count}}', count.toLocaleString());
        item.append(label, ' — ', value);
        list.append(item);
    }
};

document.querySelector('#refreshBlockedDomains').addEventListener('click', render);
render();

/******************************************************************************/
