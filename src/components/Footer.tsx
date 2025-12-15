import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-border/30 bg-card/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="text-2xl font-bold text-gradient-gold">
              STOXOR
            </Link>
            <p className="mt-4 text-muted-foreground text-sm max-w-md">
              Découvrez notre sélection premium de produits mode et accessoires. 
              Qualité et style à prix accessibles.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/catalogue" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Catalogue
                </Link>
              </li>
              <li>
                <Link to="/auth" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Connexion
                </Link>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Informations</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Livraison internationale</li>
              <li>Paiement sécurisé</li>
              <li>Service client 24/7</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} STOXOR. Tous droits réservés.
          </p>
          <p className="text-sm text-muted-foreground">
            Créer par <span className="text-primary font-medium">STOXOR</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
