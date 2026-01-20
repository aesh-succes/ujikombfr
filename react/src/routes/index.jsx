//import react router dom
import { Routes, Route } from "react-router-dom";

//import view homepage
import Home from '../views/home.jsx';

//import view posts index
import UserIndex from '../views/users/index.jsx';
import UserCreate from '../views/users/create.jsx';
import UserEdit from '../views/users/edit.jsx';

import KategoriIndex from '../views/kategoris/index.jsx';
import KategoriCreate from '../views/kategoris/create.jsx';
import KategoriEdit from '../views/kategoris/edit.jsx';

import SiswaIndex from '../views/siswas/index.jsx';
import SiswaCreate from '../views/siswas/create.jsx';
import SiswaEdit from '../views/siswas/edit.jsx';

import BukuIndex from '../views/bukus/index.jsx';
import BukuCreate from '../views/bukus/create.jsx';
import BukuEdit from '../views/bukus/edit.jsx';

import PeminjamenIndex from '../views/peminjamen/index.jsx';
import PeminjamenCreate from '../views/peminjamen/create.jsx';
import PeminjamenEdit from '../views/peminjamen/edit.jsx';

import BukuShow from '../views/bukus/show.jsx';

function RoutesIndex() {
    return (
        <Routes>

            {/* route "/" */}
            <Route path="/" element={<Home />} />

            <Route path="/users" element={<UserIndex />} />
            <Route path="/users/create" element={<UserCreate />} />
            <Route path="/users/edit/:id" element={<UserEdit />} />

            <Route path="/kategoris" element={<KategoriIndex />} />
            <Route path="/kategoris/create" element={<KategoriCreate />} />
            <Route path="/kategoris/edit/:id" element={<KategoriEdit />} />

            <Route path="/siswas" element={<SiswaIndex />} />
            <Route path="/siswas/create" element={<SiswaCreate />} />
            <Route path="/siswas/edit/:id" element={<SiswaEdit />} />

            <Route path="/bukus" element={<BukuIndex />} />
            <Route path="/bukus/create" element={<BukuCreate />} />
            <Route path="/bukus/edit/:id" element={<BukuEdit />} />

            <Route path="/peminjamen" element={<PeminjamenIndex />} />
            <Route path="/peminjamen/create" element={<PeminjamenCreate />} />
            <Route path="/peminjamen/edit/:id" element={<PeminjamenEdit />} />

            <Route path="/bukus/show/:id" element={<BukuShow />} />

        </Routes>
    )
}

export default RoutesIndex