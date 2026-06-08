import React from 'react'

function Router() {
  return (
    <div>
        <Router>
            <React.Suspense fallback={<div>Loading...</div>}>
                <Routes>
                    <Route path='/' element={<Home />} />
                    <Route path='/details/:id' element={<Details />} />
                </Routes>
            </React.Suspense>
        </Router>
    </div>
  )
}

export default Router