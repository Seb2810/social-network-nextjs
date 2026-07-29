'use client';
import React, { useRef, useState } from 'react';
import {
  Button,
  Dialog,
  Checkbox,
  Typography,
  DialogBody,
  IconButton,
  DialogHeader,
  DialogFooter,
} from '@material-tailwind/react';
import { XMarkIcon } from '@heroicons/react/24/outline';

import { useAppDispatch } from './../../../lib/hooks';
import { updateTerm } from './../../../lib/features/TermSlice';
import { useAppSelector } from './../../../lib/hooks';

type ChildProps = {
  onAccept: () => void;
};

export const Child = ({ onAccept }: ChildProps) => {
  const [open, setOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [checked, setChecked] = useState(false);

  const listInnerRef = useRef<HTMLDivElement | null>(null);

  const handleOpen = () => setOpen(!open);

  const onScroll = () => {
    if (listInnerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = listInnerRef.current;
      if (scrollTop + clientHeight >= scrollHeight - 5) {
        setIsVisible(true);
      }
    }
  };

  return (
    <>
      <button
        onClick={handleOpen}
        className="rounded-md border border-transparent text-blue-500 py-2 px-4 flex items-center text-center text-sm transition-all text-slate-600 hover:bg-slate-100 focus:bg-slate-100 active:bg-slate-100 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        type="button"
      >
        Terms and Conditions
      </button>
      <Dialog size="lg" open={open} handler={handleOpen} className="p-4">
        <DialogHeader className="relative m-0 block">
          <h2 className="text-2xl font-bold">Terms and Conditions</h2>

          <div></div>

          <div
            onScroll={onScroll}
            ref={listInnerRef}
            className="mt-1 text-sm text-gray-600 overflow-auto h-32"
          >
            Dernière mise à jour Date
            <br />
            Le présent avis de confidentialité de Nom de la société (faisant
            affaire sous le nom de Nom abrégé de la société) ( &lsquo;Société
            &lsquo;, &lsquo;nous &lsquo;, &lsquo;notre &lsquo; ou &lsquo;nos
            &lsquo;), décrit comment et pourquoi nous pouvons recueillir,
            stocker, utiliser et ou partager ( &lsquo;traiter &lsquo;) vos
            informations lorsque vous utilisez nos services ( &lsquo;Services
            &lsquo;), par exemple lorsque vous.. :
            <br />
            Visitez notre site web à l&lsquo;adresse URL du site web, ou tout
            autre site web qui renvoie au présent avis de confidentialité.
            Télécharger et utiliser nos applications, telles que notre
            application mobile - Nom de l &lsquo;application mobile, notre
            application Facebook - Nom de l &lsquo;application Facebook, ou
            toute autre application qui renvoie à la présente note d
            &lsquo;information sur la protection des données. S &lsquo;engager
            avec nous par d&lsquo;autres moyens - y compris les ventes, le
            marketing ou les événements. Vous avez des questions ou des
            inquiétudes ? La lecture de cet avis de confidentialité vous aidera
            à comprendre vos droits et vos choix en matière de protection de la
            vie privée. Si vous n &lsquo;êtes pas d &lsquo;accord avec nos
            politiques et pratiques, veuillez ne pas utiliser nos services. Si
            vous avez encore des questions ou des préoccupations, veuillez nous
            contacter à l &lsquo;adresse adresse électronique.
            <br />
            Cette politique de confidentialité a été créée par Termlylsquo;s
            Générateur de politique de confidentialité.
            <br />
            RÉSUMÉ DES POINTS CLÉS
            <br />
            Ce résumé présente les points clés de notre avis de confidentialité,
            mais vous pouvez obtenir plus de détails sur chacun de ces sujets en
            utilisant notre table des matières ci-dessous pour trouver la
            section que vous recherchez.
            <br />
            Quelles informations personnelles traitons-nous ? Lorsque vous
            visitez, utilisez ou naviguez sur nos services, nous pouvons traiter
            des informations personnelles en fonction de la manière dont vous
            interagissez avec Nom de l &lsquo;entreprise et les services, des
            choix que vous faites et des produits et fonctionnalités que vous
            utilisez.
            <br />
            Traitons-nous des informations personnelles sensibles ? Nous ne
            traitons pas d &lsquo;informations personnelles sensibles. Nous
            pouvons traiter des informations personnelles sensibles lorsque cela
            est nécessaire avec votre consentement ou lorsque la loi applicable
            le permet.
            <br />
            Recevez-vous des informations de la part de tiers ? Nous pouvons
            recevoir des informations provenant de bases de données publiques,
            de partenaires marketing, de plateformes de médias sociaux et d
            &lsquo;autres sources extérieures.
            <br />
            Comment traitez-vous mes informations ? Nous traitons vos
            informations pour fournir, améliorer et administrer nos services,
            communiquer avec vous, pour la sécurité et la prévention de la
            fraude, et pour nous conformer à la loi. Nous pouvons également
            traiter vos informations à d &lsquo;autres fins avec votre
            consentement. Nous ne traitons vos informations que lorsque nous
            avons une raison légale valable de le faire.
            <br />
            Dans quelles situations et avec quels types de parties
            partageons-nous des informations personnelles ? Nous pouvons
            partager des informations dans des situations spécifiques et avec
            des catégories spécifiques de tiers.
            <br />
            Comment assurons-nous la sécurité de vos informations ? Nous avons
            mis en place des processus et des procédures organisationnels et
            techniques pour protéger vos informations personnelles. Toutefois,
            aucune transmission électronique sur l &lsquo;internet ou
            technologie de stockage de l &lsquo;information ne peut être
            garantie à 100 %. Nous ne pouvons donc pas promettre ou garantir que
            des pirates informatiques, des cybercriminels ou d &lsquo;autres
            tiers non autorisés ne seront pas en mesure de déjouer notre
            sécurité et de collecter, d &lsquo;accéder, de voler ou de modifier
            vos informations de manière inappropriée.
            <br />
            Quels sont vos droits ? En fonction de votre situation géographique,
            la législation applicable en matière de protection de la vie privée
            peut vous conférer certains droits concernant vos informations
            personnelles.
            <br />
            Comment puis-je exercer mes droits ? La manière la plus simple d
            &lsquo;exercer vos droits est de remplir notre formulaire de demande
            d &lsquo;information de la personne concernée, disponible ici : URL
            du formulaire DSAR, ou en nous contactant. Nous examinerons toute
            demande et y donnerons suite conformément aux lois applicables en
            matière de protection des données.
            <br />
            Vous souhaitez en savoir plus sur ce que Nom de l &lsquo;entreprise
            fait des informations qu &lsquo;elle recueille ? Consultez l
            &lsquo;avis dans son intégralité ci-dessous.
            <br />
            TABLE DES MATIÈRES
            <br />
            1. QUELLES INFORMATIONS RECUEILLONS-NOUS ?<br />
            2. COMMENT TRAITONS-NOUS VOS INFORMATIONS ?<br />
            <br />
            3. QUELLES SONT LES BASES JURIDIQUES SUR LESQUELLES NOUS NOUS
            APPUYONS POUR TRAITER VOS INFORMATIONS PERSONNELLES ?
            <br />
            4. QUAND ET AVEC QUI PARTAGEONS-NOUS VOS INFORMATIONS PERSONNELLES ?
            5. QUELLE EST NOTRE POSITION SUR LES SITES WEB DE TIERS ? 6.
            UTILISONS-NOUS DES COOKIES ET D &lsquo;AUTRES TECHNOLOGIES DE SUIVI
            ?<br />
            7. COMMENT GÉRONS-NOUS VOS IDENTIFIANTS SOCIAUX ?<br />
            8. VOS INFORMATIONS SONT-ELLES TRANSFÉRÉES AU NIVEAU INTERNATIONAL ?
            <br />
            9. COMBIEN DE TEMPS CONSERVONS-NOUS VOS INFORMATIONS ?<br />
            10. COMMENT ASSURONS-NOUS LA SÉCURITÉ DE VOS INFORMATIONS ?<br />
            11. RECUEILLONS-NOUS DES INFORMATIONS SUR LES MINEURS ?<br />
            12. QUELS SONT VOS DROITS EN MATIÈRE DE PROTECTION DE LA VIE PRIVÉE
            ?<br />
            13. CONTRÔLES DES FONCTIONS &lsquo;DO-NOT-TRACK &lsquo; (NE PAS
            SUIVRE)
            <br />
            14. LES RÉSIDENTS DE CALIFORNIE ONT-ILS DES DROITS SPÉCIFIQUES EN
            MATIÈRE DE PROTECTION DE LA VIE PRIVÉE ?<br />
            15. LES RÉSIDENTS DE VIRGINIE ONT-ILS DES DROITS SPÉCIFIQUES EN
            MATIÈRE DE PROTECTION DE LA VIE PRIVÉE ?<br />
            16. FAISONS-NOUS DES MISES À JOUR DE CETTE NOTICE ?<br />
            17. COMMENT POUVEZ-VOUS NOUS CONTACTER AU SUJET DE CETTE NOTICE ?
            <br />
            18. COMMENT POUVEZ-VOUS CONSULTER, METTRE À JOUR OU SUPPRIMER LES
            DONNÉES QUE NOUS COLLECTONS AUPRÈS DE VOUS ?<br />
            <br />
            1. QUELLES SONT LES INFORMATIONS QUE NOUS RECUEILLONS ?<br />
            Informations personnelles que vous nous communiquez
            <br />
            En bref : nous recueillons les informations personnelles que vous
            nous fournissez.
            <br />
            Nous recueillons les informations personnelles que vous nous
            fournissez volontairement lorsque vous vous inscrivez sur les
            services, manifestez un intérêt pour obtenir des informations sur
            nous ou sur nos produits et services, lorsque vous participez à des
            activités sur les services, ou lorsque vous nous contactez.
            <br />
            Informations personnelles fournies par vous. Les informations
            personnelles que nous recueillons dépendent du contexte de vos
            interactions avec nous et les services, des choix que vous faites et
            des produits et fonctions que vous utilisez. Les informations
            personnelles que nous recueillons peuvent être les suivantes :
            <br />
            Informations personnelles collectées
            <br />
            Informations sensibles. Nous ne traitons pas d &lsquo;informations
            sensibles. Lorsque cela est nécessaire, avec votre consentement ou
            dans la mesure où la loi applicable le permet, nous traitons les
            catégories suivantes d &lsquo;informations sensibles :
            <br />
            Informations sensibles collectées
            <br />
            Données de paiement. Nous pouvons collecter les données nécessaires
            au traitement de votre paiement si vous effectuez des achats, telles
            que votre numéro d &lsquo;instrument de paiement (comme un numéro de
            carte de crédit) et le code de sécurité associé à votre instrument
            de paiement. Toutes les données de paiement sont stockées par Nom du
            fournisseur. Vous pouvez trouver le(s) lien(s) de leur avis de
            confidentialité ici : Politique de confidentialité du vendeur.
            <br />
            Données de connexion aux médias sociaux. Nous pouvons vous offrir la
            possibilité de vous inscrire en utilisant les détails de votre
            compte de média social existant, comme votre compte Facebook,
            Twitter ou tout autre compte de média social. Si vous choisissez de
            vous inscrire de cette manière, nous collecterons les informations
            décrites dans la section intitulée &lsquo;COMMENT TRAITONS-NOUS VOS
            LOGINS SOCIAUX ?
            <br />
            Données relatives à l &lsquo;application. Si vous utilisez notre
            (nos) application(s), nous pouvons également collecter les
            informations suivantes si vous choisissez de nous en donner l
            &lsquo;accès ou l &lsquo;autorisation :
            <br />
            Informations de géolocalisation. Nous pouvons demander l
            &lsquo;accès ou l &lsquo;autorisation de suivre les informations de
            géolocalisation de votre appareil mobile, soit en permanence, soit
            pendant que vous utilisez notre ou nos applications mobiles, afin de
            fournir certains services de géolocalisation. Si vous souhaitez
            modifier notre accès ou nos autorisations, vous pouvez le faire dans
            les paramètres de votre appareil. Accès aux appareils mobiles. Nous
            pouvons demander l &lsquo;accès ou la permission d &lsquo;utiliser
            certaines fonctions de votre appareil mobile, y compris le
            Bluetooth, le calendrier, l &lsquo;appareil photo, les propres
            fonctions et d &lsquo;autres fonctions de votre appareil mobile. Si
            vous souhaitez modifier notre accès ou nos autorisations, vous
            pouvez le faire dans les paramètres de votre appareil. Données
            relatives aux appareils mobiles. Nous collectons automatiquement des
            informations sur l &lsquo;appareil (telles que l &lsquo;identifiant,
            le modèle et le fabricant de votre appareil mobile), le système d
            &lsquo;exploitation, les informations sur la version et la
            configuration du système, les numéros d &lsquo;identification de l
            &lsquo;appareil et de l &lsquo;application, le type et la version du
            navigateur, le modèle de matériel, le fournisseur de services
            Internet et ou l &lsquo;opérateur mobile, et l &lsquo;adresse IP (ou
            serveur proxy). Si vous utilisez nos applications, nous pouvons
            également collecter des informations sur le réseau téléphonique
            associé à votre appareil mobile, le système d &lsquo;exploitation ou
            la plateforme de votre appareil mobile, le type d &lsquo;appareil
            mobile que vous utilisez, l &lsquo;identifiant unique de votre
            appareil mobile et des informations sur les fonctions de nos
            applications auxquelles vous avez accédé. Notifications push. Nous
            pouvons demander à vous envoyer des notifications push concernant
            votre compte ou certaines fonctionnalités de l &lsquo;application ou
            des applications. Si vous souhaitez ne pas recevoir ce type de
            communications, vous pouvez les désactiver dans les paramètres de
            votre appareil. Ces informations sont principalement nécessaires
            pour maintenir la sécurité et le fonctionnement de notre (nos)
            application(s), pour le dépannage et à des fins d &lsquo;analyse et
            de rapport internes.
            <br />
            Toutes les informations personnelles que vous nous fournissez
            doivent être vraies, complètes et exactes, et vous devez nous
            informer de toute modification de ces informations personnelles.
            <br />
            Informations collectées automatiquement
            <br />
            En bref : Certaines informations - telles que votre adresse de
            protocole Internet (IP) et ou les caractéristiques de votre
            navigateur et de votre appareil - sont collectées automatiquement
            lorsque vous visitez nos services.
            <br />
            Nous recueillons automatiquement certaines informations lorsque vous
            visitez, utilisez ou naviguez sur les services. Ces informations ne
            révèlent pas votre identité spécifique (comme votre nom ou vos
            coordonnées), mais peuvent inclure des informations sur l
            &lsquo;appareil et l &lsquo;utilisation, comme votre adresse IP, les
            caractéristiques du navigateur et de l &lsquo;appareil, le système d
            &lsquo;exploitation, les préférences linguistiques, les URL de
            référence, le nom de l &lsquo;appareil, le pays, la localisation,
            des informations sur la manière et le moment où vous utilisez nos
            services, ainsi que d &lsquo;autres informations techniques. Ces
            informations sont principalement nécessaires pour maintenir la
            sécurité et le fonctionnement de nos services, ainsi qu &lsquo;à des
            fins d &lsquo;analyse et de rapport internes.
            <br />
            Comme de nombreuses entreprises, nous recueillons également des
            informations par le biais de cookies et de technologies similaires.
            Vous trouverez plus d &lsquo;informations à ce sujet dans notre avis
            sur les cookies : Cookie Notice URL.
            <br />
            Les informations que nous recueillons sont les suivantes :
            <br />
            Données de connexion et d &lsquo;utilisation. Les données de
            connexion et d &lsquo;utilisation sont des informations relatives au
            service, au diagnostic, à l &lsquo;utilisation et à la performance
            que nos serveurs collectent automatiquement lorsque vous accédez à
            nos services ou les utilisez et que nous enregistrons dans des
            fichiers de connexion. Selon la manière dont vous interagissez avec
            nous, ces données de journal peuvent inclure votre adresse IP, des
            informations sur votre appareil, votre type de navigateur et vos
            paramètres, ainsi que des informations sur votre activité dans les
            services (telles que les horodatages associés à votre utilisation,
            les pages et les fichiers consultés, les recherches et les autres
            actions que vous effectuez, telles que les fonctions que vous
            utilisez), des informations sur les événements de l &lsquo;appareil
            (telles que l &lsquo;activité du système, les rapports d
            &lsquo;erreur (parfois appelés &lsquo;crash dumps &lsquo;) et les
            paramètres du matériel). Données relatives à l &lsquo;appareil. Nous
            collectons des données sur les appareils, telles que des
            informations sur votre ordinateur, votre téléphone, votre tablette
            ou tout autre appareil que vous utilisez pour accéder aux services.
            En fonction de l &lsquo;appareil utilisé, ces données peuvent
            inclure des informations telles que votre adresse IP (ou serveur
            proxy), les numéros d &lsquo;identification de l &lsquo;appareil et
            de l &lsquo;application, la localisation, le type de navigateur, le
            modèle de matériel, le fournisseur d &lsquo;accès Internet et ou l
            &lsquo;opérateur mobile, le système d &lsquo;exploitation et les
            informations relatives à la configuration du système. Données de
            localisation. Nous collectons des données de localisation telles que
            des informations sur l &lsquo;emplacement de votre appareil, qui
            peuvent être précises ou imprécises. La quantité d
            &lsquo;informations collectées dépend du type et des paramètres de l
            &lsquo;appareil que vous utilisez pour accéder aux services. Par
            exemple, nous pouvons utiliser le GPS et d &lsquo;autres
            technologies pour collecter des données de géolocalisation qui nous
            indiquent votre emplacement actuel (sur la base de votre adresse
            IP). Vous pouvez choisir de ne pas nous autoriser à collecter ces
            informations, soit en refusant l &lsquo;accès à ces informations,
            soit en désactivant les paramètres de localisation de votre
            appareil. Toutefois, si vous choisissez de vous désengager, il se
            peut que vous ne puissiez pas utiliser certains aspects des
            services. Autre Informations recueillies auprès d &lsquo;autres
            sources
            <br />
            En bref : nous pouvons collecter des données limitées à partir de
            bases de données publiques, de partenaires marketing, de plateformes
            de médias sociaux et d &lsquo;autres sources extérieures.
            <br />
            Afin d &lsquo;améliorer notre capacité à vous proposer un marketing,
            des offres et des services pertinents et à mettre à jour nos
            dossiers, nous pouvons obtenir des informations vous concernant
            auprès d &lsquo;autres sources, telles que des bases de données
            publiques, des partenaires de marketing conjoint, des programmes d
            &lsquo;affiliation, des fournisseurs de données, des plates-formes
            de médias sociaux et d &lsquo;autres tierces parties. Ces
            informations comprennent les adresses postales, les fonctions, les
            adresses électroniques, les numéros de téléphone, les données d
            &lsquo;intention (ou les données sur le comportement des
            utilisateurs), les adresses de protocole Internet (IP), les profils
            de médias sociaux, les URL de médias sociaux et les profils
            personnalisés, à des fins de publicité ciblée et de promotion d
            &lsquo;événements. Si vous interagissez avec nous sur une plateforme
            de médias sociaux en utilisant votre compte de médias sociaux (par
            exemple, Facebook ou Twitter), nous recevons des informations
            personnelles vous concernant, telles que votre nom, votre adresse
            électronique et votre sexe. Toute information personnelle que nous
            recueillons à partir de votre compte de média social dépend des
            paramètres de confidentialité de votre compte de média social.
            <br />
            Informations collectées lorsque vous utilisez notre (nos)
            application(s) Facebook. Par défaut, nous accédons aux informations
            de base de votre compte Facebook, notamment votre nom, votre adresse
            électronique, votre sexe, votre date d &lsquo;anniversaire, votre
            ville actuelle et l &lsquo;URL de votre photo de profil, ainsi qu
            &lsquo;à d &lsquo;autres informations que vous choisissez de rendre
            publiques. Nous pouvons également demander l &lsquo;accès à d
            &lsquo;autres autorisations liées à votre compte, telles que les
            amis, les check-ins et les likes, et vous pouvez choisir de nous
            accorder ou de nous refuser l &lsquo;accès à chaque autorisation
            individuelle. Pour plus d &lsquo;informations sur les autorisations
            Facebook, consultez la page de référence sur les autorisations
            Facebook .
            <br />
            2. COMMENT TRAITONS-NOUS VOS INFORMATIONS ?<br />
            En bref : nous traitons vos informations pour fournir, améliorer et
            gérer nos services, communiquer avec vous, pour la sécurité et la
            prévention de la fraude, et pour nous conformer à la loi. Nous
            pouvons également traiter vos informations à d &lsquo;autres fins
            avec votre consentement.
            <br />
            Nous traitons vos informations personnelles pour diverses raisons,
            en fonction de la manière dont vous interagissez avec nos services,
            notamment :
            <br />
            Faciliter la création et l &lsquo;authentification des comptes et
            gérer les comptes des utilisateurs. Nous pouvons traiter vos
            informations afin que vous puissiez créer votre compte et vous y
            connecter, ainsi que pour maintenir votre compte en bon état de
            fonctionnement. Fournir et faciliter la fourniture de services à l
            &lsquo;utilisateur. Nous pouvons traiter vos informations pour vous
            fournir le service demandé. Répondre aux demandes des utilisateurs
            offrir une assistance aux utilisateurs. Nous pouvons traiter vos
            informations pour répondre à vos demandes et résoudre tout problème
            potentiel que vous pourriez avoir avec le service demandé. Pour vous
            envoyer des informations administratives. Nous pouvons traiter vos
            informations pour vous envoyer des détails sur nos produits et
            services, des modifications de nos conditions et politiques, et d
            &lsquo;autres informations similaires. Pour exécuter et gérer vos
            commandes. Nous pouvons traiter vos informations pour exécuter et
            gérer vos commandes, paiements, retours et échanges effectués par l
            &lsquo;intermédiaire des services. Pour permettre les communications
            entre utilisateurs. Nous pouvons traiter vos informations si vous
            choisissez d &lsquo;utiliser l &lsquo;une de nos offres qui permet
            de communiquer avec un autre utilisateur. Pour demander un retour d
            &lsquo;information. Nous pouvons traiter vos informations lorsque
            cela est nécessaire pour vous demander un retour d
            &lsquo;information et pour vous contacter au sujet de votre
            utilisation de nos services. Pour vous envoyer des communications
            marketing et promotionnelles. Nous pouvons traiter les informations
            personnelles que vous nous envoyez à des fins de marketing, si cela
            correspond à vos préférences en matière de marketing. Vous pouvez à
            tout moment refuser de recevoir nos courriels de marketing. Pour
            plus d &lsquo;informations, voir &lsquo;QUELS SONT VOS DROITS EN
            MATIÈRE DE CONFIDENTIALITÉ &lsquo; ci-dessous). Pour vous proposer
            des publicités ciblées. Nous pouvons traiter vos informations afin
            de développer et d &lsquo;afficher un contenu personnalisé et des
            publicités adaptées à vos centres d &lsquo;intérêt, à votre
            localisation, etc. Pour plus d &lsquo;informations, consultez notre
            avis sur les cookies : Cookie Notice URL. Pour protéger nos
            services. Nous pouvons traiter vos informations dans le cadre des
            efforts que nous déployons pour assurer la sécurité de nos services,
            y compris la surveillance et la prévention de la fraude. Identifier
            les tendances d &lsquo;utilisation. Nous pouvons traiter des
            informations sur la manière dont vous utilisez nos services afin de
            mieux comprendre comment ils sont utilisés et de les améliorer.
            Déterminer l &lsquo;efficacité de nos campagnes de marketing et de
            promotion. Nous pouvons traiter vos informations afin de mieux
            comprendre comment vous proposer des campagnes de marketing et de
            promotion qui vous conviennent le mieux. Pour sauver ou protéger l
            &lsquo;intérêt vital d &lsquo;une personne. Nous pouvons traiter vos
            informations lorsque cela est nécessaire pour sauver ou protéger l
            &lsquo;intérêt vital d &lsquo;une personne, par exemple pour
            prévenir un préjudice. Autre 3. SUR QUELLES BASES JURIDIQUES NOUS
            APPUYONS-NOUS POUR TRAITER VOS INFORMATIONS ?<br />
            En bref : nous ne traitons vos informations personnelles que lorsque
            nous estimons que cela est nécessaire et que nous avons une raison
            légale valable (c &lsquo;est-à-dire une base juridique) de le faire
            en vertu du droit applicable, par exemple avec votre consentement,
            pour nous conformer à la législation, pour vous fournir des
            services, pour nous acquitter de nos obligations contractuelles,
            pour protéger vos droits ou pour répondre à nos intérêts commerciaux
            légitimes.
            <br />
            Si vous êtes situé dans l &lsquo;UE ou au Royaume-Uni, cette section
            s &lsquo;applique à vous.
            <br />
            Le règlement général sur la protection des donnéesGDPRRGPD) et le
            GDPR britannique exigent que nous expliquions les bases juridiques
            valides sur lesquelles nous nous appuyons pour traiter vos
            informations personnelles. Ainsi, nous pouvons nous appuyer sur les
            bases juridiques suivantes pour traiter vos informations
            personnelles :
            <br />
            Consentement. Nous pouvons traiter vos informations si vous nous
            avez donné la permission (c &lsquo;est-à-dire le consentement) d
            &lsquo;utiliser vos informations personnelles à des fins
            spécifiques. Vous pouvez retirer votre consentement à tout moment.
            Exécution d &lsquo;un contrat. Nous pouvons traiter vos informations
            personnelles lorsque nous estimons que cela est nécessaire pour
            remplir nos obligations contractuelles à votre égard, y compris la
            fourniture de nos services, ou à votre demande avant de conclure un
            contrat avec vous. Intérêts légitimes. Nous pouvons traiter vos
            informations lorsque nous estimons que cela est raisonnablement
            nécessaire pour atteindre nos intérêts commerciaux légitimes et que
            ces intérêts ne l &lsquo;emportent pas sur vos intérêts et vos
            droits et libertés fondamentaux. Par exemple, nous pouvons traiter
            vos informations personnelles pour certaines des finalités décrites
            afin de : Envoyer aux utilisateurs des informations sur les offres
            spéciales et les réductions sur nos produits et services développer
            et afficher un contenu publicitaire personnalisé et pertinent pour
            nos utilisateurs Analyser l &lsquo;utilisation de nos services afin
            de les améliorer et de fidéliser les utilisateurs. Soutenir nos
            activités de marketing
            <br />
            Diagnostiquer les problèmes et ou prévenir les activités
            frauduleuses
            <br />
            Comprendre comment nos utilisateurs utilisent nos produits et
            services afin d &lsquo;améliorer l &lsquo;expérience de l
            &lsquo;utilisateur Autre
            <br />
            Obligations légales. Nous pouvons traiter vos informations lorsque
            nous estimons que cela est nécessaire pour nous conformer à nos
            obligations légales, par exemple pour coopérer avec un organisme
            chargé de l &lsquo;application de la loi ou un organisme de
            réglementation, pour exercer ou défendre nos droits légaux ou pour
            divulguer vos informations à titre de preuve dans le cadre d
            &lsquo;un litige dans lequel nous sommes impliqués. Intérêts vitaux.
            Nous pouvons traiter vos informations lorsque nous pensons qu
            &lsquo;il est nécessaire de protéger vos intérêts vitaux ou les
            intérêts vitaux d &lsquo;un tiers, par exemple dans des situations
            impliquant des menaces potentielles pour la sécurité d &lsquo;une
            personne. D &lsquo;un point de vue juridique, nous sommes
            généralement le &lsquo;responsable du traitement &lsquo; des
            informations personnelles décrites dans le présent avis de
            confidentialité, conformément aux lois européennes sur la protection
            des données, puisque nous déterminons les moyens et ou les finalités
            du traitement des données que nous effectuons. Cet avis de
            confidentialité ne s &lsquo;applique pas aux informations
            personnelles que nous traitons en tant que &lsquo;processeur de
            données &lsquo; pour le compte de nos clients. Dans ce cas, le
            client auquel nous fournissons des services et avec lequel nous
            avons conclu un accord de traitement des données est le
            &lsquo;contrôleur des données &lsquo; responsable de vos
            informations personnelles, et nous traitons simplement vos
            informations en son nom conformément à vos instructions. Si vous
            souhaitez en savoir plus sur les pratiques de nos clients en matière
            de protection de la vie privée, nous vous invitons à lire leurs
            politiques de protection de la vie privée et à leur poser toutes les
            questions que vous souhaitez.
            <br />
            Si vous êtes situé au Canada, cette section s &lsquo;applique à
            vous.
            <br />
            Nous pouvons traiter vos informations si vous nous avez donné l
            &lsquo;autorisation spécifique (c &lsquo;est-à-dire le consentement
            explicite) d &lsquo;utiliser vos informations personnelles à des
            fins spécifiques, ou dans des situations où votre autorisation peut
            être déduite (c &lsquo;est-à-dire le consentement implicite). Vous
            pouvez retirer votre consentement à tout moment.
            <br />
            Dans certains cas exceptionnels, nous pouvons être légalement
            autorisés, en vertu de la loi applicable, à traiter vos informations
            sans votre consentement, y compris, par exemple :
            <br />
            Si la collecte est clairement dans l &lsquo;intérêt d &lsquo;une
            personne et que le consentement ne peut être obtenu en temps utile
            Pour les enquêtes et la détection et la prévention de la fraude Pour
            les transactions commerciales, sous réserve que certaines conditions
            soient remplies S &lsquo;il est contenu dans une déclaration de
            témoin et que la collecte est nécessaire pour évaluer, traiter ou
            régler une demande d &lsquo;indemnisation. Pour identifier les
            personnes blessées, malades ou décédées et communiquer avec leurs
            proches Si nous avons des motifs raisonnables de croire qu
            &lsquo;une personne a été, est ou pourrait être victime d &lsquo;un
            abus financier S &lsquo;il est raisonnable de s &lsquo;attendre à ce
            que la collecte et l &lsquo;utilisation avec consentement
            compromettent la disponibilité ou l &lsquo;exactitude des
            informations et si la collecte est raisonnable à des fins liées à
            une enquête sur une violation d &lsquo;un accord ou une
            contravention au droit du Canada ou d &lsquo;une province. Si la
            divulgation est nécessaire pour se conformer à une citation à
            comparaître, à un mandat, à une ordonnance du tribunal ou aux règles
            du tribunal relatives à la production de documents. si elles ont été
            produites par une personne dans le cadre de son emploi, de son
            entreprise ou de sa profession et que la collecte est compatible
            avec les objectifs pour lesquels les informations ont été produites
            Si la collection est uniquement destinée à des fins journalistiques,
            artistiques ou littéraires Si l &lsquo;information est accessible au
            public et est spécifiée par les règlements 4. QUAND ET AVEC QUI
            PARTAGEONS-NOUS VOS INFORMATIONS PERSONNELLES ? En bref : nous
            pouvons partager des informations dans des situations spécifiques
            décrites dans cette section et ou avec les catégories de tiers
            suivantes.
            <br />
            Fournisseurs, consultants et autres prestataires de services tiers.
            Nous pouvons partager vos données avec des vendeurs, des
            prestataires de services, des contractants ou des agents tiers (
            &lsquo;tiers &lsquo;) qui fournissent des services pour nous ou en
            notre nom et qui ont besoin d &lsquo;accéder à ces informations pour
            effectuer leur travail. Nous avons mis en place des contrats avec
            nos tiers, qui sont conçus pour contribuer à la protection de vos
            informations personnelles. Cela signifie qu &lsquo;ils ne peuvent
            rien faire avec vos informations personnelles à moins que nous ne
            leur ayons donné l &lsquo;ordre de le faire. Ils ne partageront pas
            non plus vos informations personnelles avec d &lsquo;autres
            organisations que la nôtre. Ils s &lsquo;engagent également à
            protéger les données qu &lsquo;ils détiennent en notre nom et à les
            conserver pendant la période que nous leur indiquons. Les catégories
            de tiers avec lesquels nous pouvons partager des informations
            personnelles sont les suivantes :
            <br />
            Réseaux publicitaires Programmes de marketing d &lsquo;affiliation
            Services d &lsquo;informatique en nuage Outils de communication et
            de collaboration Services d &lsquo;analyse de données Fournisseurs
            de services de stockage de données Outils de finance et de
            comptabilité Entités publiques Fournisseurs de services de
            traitement des commandes Processeurs de paiement Outils de contrôle
            des performances Outils d &lsquo;ingénierie et de conception de
            produits Plateformes de reciblage Outils de vente et de marketing
            Réseaux sociaux Outils de test Services d &lsquo;enregistrement et d
            &lsquo;authentification des comptes d &lsquo;utilisateurs
            Fournisseurs de services d &lsquo;hébergement de sites web Autre
            Nous pouvons également être amenés à partager vos informations
            personnelles dans les situations suivantes :
            <br />
            Transferts d &lsquo;entreprise. Nous pouvons partager ou transférer
            vos informations dans le cadre d &lsquo;une fusion, d &lsquo;une
            vente d &lsquo;actifs de la société, d &lsquo;un financement ou d
            &lsquo;une acquisition de tout ou partie de nos activités à une
            autre société, ou pendant les négociations relatives à une telle
            opération. Lorsque nous utilisons les API de la plate-forme Google
            Maps. Nous pouvons partager vos informations avec certaines API de
            la plate-forme Google Maps (par exemple, Google Maps API, Places
            API). Pour en savoir plus sur la politique de confidentialité de
            Google, veuillez consulter ce lien. Nous utilisons certaines API de
            la plate-forme Google Maps pour récupérer certaines informations
            lorsque vous faites des demandes spécifiques à un lieu. Il s
            &lsquo;agit notamment de : Liste des informations collectées, et d
            &lsquo;autres informations similaires. Vous trouverez une liste
            complète des fins auxquelles nous utilisons les informations dans
            cette section et dans la section précédente intitulée &lsquo;COMMENT
            TRAITONS-NOUS VOS INFORMATIONS ?Nous obtenons et stockons sur votre
            appareil ( &lsquo;cache &lsquo;) votre localisation pendant # mois.
            Vous pouvez révoquer votre consentement à tout moment en nous
            contactant aux coordonnées indiquées à la fin du présent document.
            Les API de la plate-forme Google Maps que nous utilisons stockent
            des cookies et d &lsquo;autres informations sur vos appareils et y
            accèdent. Si vous êtes un utilisateur résidant dans l &lsquo;Espace
            économique européen (pays de l &lsquo;UE, Islande, Liechtenstein et
            Norvège) ou au Royaume-Uni, veuillez consulter notre Avis relatif
            aux cookies, disponible sur ce lien : URL de l &lsquo;avis sur les
            cookies. Sociétés affiliées. Nous pouvons partager vos informations
            avec nos sociétés affiliées, auquel cas nous exigerons que ces
            sociétés affiliées respectent le présent avis de confidentialité.
            Les sociétés affiliées comprennent notre société mère et toutes les
            filiales, partenaires de coentreprise ou autres sociétés que nous
            contrôlons ou qui sont sous contrôle commun avec nous. Partenaires
            commerciaux. Nous pouvons partager vos informations avec nos
            partenaires commerciaux pour vous offrir certains produits, services
            ou promotions. Autres utilisateurs. Lorsque vous partagez des
            informations personnelles (par exemple, en publiant des
            commentaires, des contributions ou d &lsquo;autres contenus sur les
            services) ou que vous interagissez d &lsquo;une autre manière avec
            les zones publiques des services, ces informations personnelles
            peuvent être consultées par tous les utilisateurs et peuvent être
            rendues publiques en dehors des services à perpétuité. Si vous
            interagissez avec d &lsquo;autres utilisateurs de nos services et
            que vous vous inscrivez à nos services par l &lsquo;intermédiaire d
            &lsquo;un réseau social (tel que Facebook), vos contacts sur le
            réseau social verront votre nom, votre photo de profil et la
            description de vos activités. De même, d &lsquo;autres utilisateurs
            pourront consulter les descriptions de votre activité, communiquer
            avec vous dans le cadre de nos services et consulter votre profil.
            Mur d &lsquo;offres. Notre ou nos applications peuvent afficher un
            &lsquo;mur d &lsquo;offres &lsquo; hébergé par des tiers. Ce mur d
            &lsquo;offres permet à des annonceurs tiers d &lsquo;offrir de la
            monnaie virtuelle, des cadeaux ou d &lsquo;autres articles aux
            utilisateurs en échange de l &lsquo;acceptation et de la réalisation
            d &lsquo;une offre publicitaire. Un tel mur d &lsquo;offres peut
            apparaître dans notre ou nos applications et vous être présenté en
            fonction de certaines données, telles que votre zone géographique ou
            des informations démographiques. Lorsque vous cliquez sur un mur d
            &lsquo;offres, vous accédez à un site web externe appartenant à d
            &lsquo;autres personnes et vous quittez notre (nos) application(s).
            Un identifiant unique, tel que votre identifiant d
            &lsquo;utilisateur, sera partagé avec le fournisseur du mur d
            &lsquo;offres afin de prévenir la fraude et de créditer correctement
            votre compte de la récompense correspondante. 5. QUELLE EST NOTRE
            POSITION SUR LES SITES WEB DE TIERS ? En bref : nous ne sommes pas
            responsables de la sécurité des informations que vous partagez avec
            des tiers vers lesquels nous pouvons établir des liens ou qui font
            de la publicité sur nos services, mais qui ne sont pas affiliés à
            nos services.
            <br />
            Les services, y compris notre mur d &lsquo;offres, peuvent renvoyer
            à des sites web, des services en ligne ou des applications mobiles
            de tiers et ou contenir des publicités de tiers qui ne sont pas
            affiliés à nous et qui peuvent renvoyer à d &lsquo;autres sites web,
            services ou applications. Par conséquent, nous ne donnons aucune
            garantie concernant ces tiers et nous ne serons pas responsables des
            pertes ou dommages causés par l &lsquo;utilisation de ces sites web,
            services ou applications de tiers. L &lsquo;inclusion d &lsquo;un
            lien vers un site web, un service ou une application d &lsquo;un
            tiers n &lsquo;implique pas que nous l &lsquo;approuvions. Nous ne
            pouvons pas garantir la sécurité et la confidentialité des données
            que vous fournissez à des tiers. Toute donnée collectée par des
            tiers n &lsquo;est pas couverte par le présent avis de
            confidentialité. Nous ne sommes pas responsables du contenu ou des
            pratiques et politiques de confidentialité et de sécurité des tiers,
            y compris d &lsquo;autres sites web, services ou applications qui
            peuvent être liés aux Services ou à partir de ceux-ci. Vous devez
            consulter les politiques de ces tiers et les contacter directement
            pour répondre à vos questions.
            <br />
            6. UTILISONS-NOUS DES COOKIES ET D &lsquo;AUTRES TECHNOLOGIES DE
            SUIVI ? En bref : Nous pouvons utiliser des cookies et d
            &lsquo;autres technologies de suivi pour collecter et stocker vos
            informations.
            <br />
            Nous pouvons utiliser des cookies et des technologies de suivi
            similaires (comme les balises web et les pixels) pour accéder à des
            informations ou les stocker. Des informations spécifiques sur la
            manière dont nous utilisons ces technologies et sur la manière dont
            vous pouvez refuser certains cookies sont présentées dans notre avis
            sur les cookies : Cookie Notice URL.
            <br />
            7. COMMENT TRAITONS-NOUS VOS IDENTIFIANTS SOCIAUX ? En bref : Si
            vous choisissez de vous inscrire ou de vous connecter à nos services
            en utilisant un compte de média social, nous pouvons avoir accès à
            certaines informations vous concernant.
            <br />
            Nos services vous offrent la possibilité de vous inscrire et de vous
            connecter en utilisant les détails de votre compte de média social
            tiers (comme vos identifiants Facebook ou Twitter). Si vous
            choisissez de le faire, nous recevrons certaines informations de
            profil vous concernant de la part de votre fournisseur de médias
            sociaux. Les informations de profil que nous recevons peuvent varier
            en fonction du fournisseur de médias sociaux concerné, mais elles
            comprennent souvent votre nom, votre adresse électronique, votre
            liste d &lsquo;amis et votre photo de profil, ainsi que d
            &lsquo;autres informations que vous choisissez de rendre publiques
            sur une telle plateforme de médias sociaux. Si vous vous connectez à
            l &lsquo;aide de Facebook, nous pouvons également vous demander d
            &lsquo;accéder à d &lsquo;autres autorisations liées à votre compte,
            telles que vos amis, vos check-ins et vos likes, et vous pouvez
            choisir de nous accorder ou de nous refuser l &lsquo;accès à chaque
            autorisation individuelle.
            <br />
            Nous n &lsquo;utiliserons les informations que nous recevons qu
            &lsquo;aux fins décrites dans le présent avis de confidentialité ou
            qui vous sont précisées sur les services concernés. Veuillez noter
            que nous ne contrôlons pas et ne sommes pas responsables des autres
            utilisations de vos informations personnelles par votre fournisseur
            de médias sociaux tiers. Nous vous recommandons de consulter leur
            avis de confidentialité pour comprendre comment ils collectent,
            utilisent et partagent vos informations personnelles, et comment
            vous pouvez définir vos préférences de confidentialité sur leurs
            sites et applications.
            <br />
            8. VOS INFORMATIONS SONT-ELLES TRANSFÉRÉES AU NIVEAU INTERNATIONAL ?
            En bref : nous pouvons transférer, stocker et traiter vos
            informations dans des pays autres que le vôtre.
            <br />
            Nos serveurs sont situés en pays où le serveur est situé. Si vous
            accédez à nos services à partir d &lsquo;un autre pays que le pays
            où le serveur est situé, sachez que vos informations peuvent être
            transférées, stockées et traitées par nous dans nos installations et
            par les tiers avec lesquels nous pouvons partager vos informations
            personnelles (voir &lsquo;QUAND ET AVEC QUI PARTAGEONS-NOUS VOS
            INFORMATIONS PERSONNELLES ? &lsquo; ci-dessus), dans le pays où les
            serveurs tiers sont situés, et dans d &lsquo;autres pays.
            <br />
            Si vous résidez dans l &lsquo;Espace économique européen (EEE) ou au
            Royaume-Uni, ces pays ne disposent pas nécessairement de lois sur la
            protection des données ou d &lsquo;autres lois similaires aussi
            complètes que celles de votre pays. Toutefois, nous prendrons toutes
            les mesures nécessaires pour protéger vos informations personnelles
            conformément au présent avis de confidentialité et à la législation
            applicable.
            <br />
            Clauses contractuelles types de la Commission européenne :
            <br />
            Nous avons mis en œuvre des mesures pour protéger vos informations
            personnelles, notamment en utilisant les clauses contractuelles
            types de la Commission européenne pour les transferts d
            &lsquo;informations personnelles entre les sociétés de notre groupe
            et entre nous et nos fournisseurs tiers. Ces clauses exigent de tous
            les destinataires qu &lsquo;ils protègent toutes les informations
            personnelles qu &lsquo;ils traitent et qui proviennent de l
            &lsquo;EEE ou du Royaume-Uni, conformément aux lois et
            réglementations européennes en matière de protection des données.
            Nos accords sur le traitement des données, qui comprennent des
            clauses contractuelles types, sont disponibles ici : URL des clauses
            contractuelles types. Nous avons mis en place des garanties
            appropriées similaires avec nos prestataires de services et
            partenaires tiers et de plus amples détails peuvent être fournis sur
            demande.
            <br />
            Règles d &lsquo;entreprise contraignantes :
            <br />
            Il s &lsquo;agit notamment d &lsquo;un ensemble de règles d
            &lsquo;entreprise contraignantes ( &lsquo;BCR &lsquo;) établies et
            mises en œuvre par Nom de l &lsquo;entreprise. Nos BCR ont été
            reconnues par les autorités de protection des données de l
            &lsquo;EEE et du Royaume-Uni comme offrant un niveau de protection
            adéquat aux informations personnelles que nous traitons au niveau
            international. Vous pouvez trouver une copie de nos BCR ici : URL
            des BCR.
            <br />
            Cadres du bouclier de protection de la vie privée UE-US et Suisse-US
            <br />
            Nom de la société et les entités et filiales suivantes : Liste des
            entités filiales se conforment au(x) cadre(s) du bouclier de
            protection de la vie privée UE-US et Suisse-US défini(s) par le
            ministère américain du commerce en ce qui concerne la collecte, l
            &lsquo;utilisation et la conservation des informations personnelles
            transférées depuis l &lsquo;Union européenne (UE), le Royaume-Uni et
            la Suisse vers les États-Unis. Bien que le Privacy Shield ne soit
            plus considéré comme un mécanisme de transfert valide aux fins de la
            législation sur la protection des données de l &lsquo;UE et de la
            Suisse, à la lumière de l &lsquo;arrêt de la Cour de justice de l
            &lsquo;Union européenne dans l &lsquo;affaire C-311 18 et de l
            &lsquo;avis du Préposé fédéral à la protection des données et à la
            transparence de la Suisse daté du 8 septembre 2020, Nom de l
            &lsquo;entreprise continuera de se conformer aux principes des
            cadres du Privacy Shield UE-États-Unis et Suisse-États-Unis. Pour en
            savoir plus sur le programme Privacy Shield, veuillez consulter le
            site www.privacyshield.gov. Pour consulter notre certification,
            veuillez visiter Privacy Shield Certification URL.
            <br />
            Nom de l &lsquo;entreprise adhère et se conforme aux principes du
            bouclier de protection de la vie privée lorsqu &lsquo;elle traite
            des informations personnelles provenant de l &lsquo;UE, du
            Royaume-Uni ou de la Suisse. Si nous avons reçu vos informations
            personnelles aux États-Unis et que nous transférons ensuite ces
            informations à un tiers agissant en tant qu &lsquo;agent, et que cet
            agent tiers traite vos informations personnelles d &lsquo;une
            manière incompatible avec les principes du bouclier de protection de
            la vie privée, nous resterons responsables, sauf si nous pouvons
            prouver que nous ne sommes pas responsables de l &lsquo;événement à
            l &lsquo;origine du dommage.
            <br />
            En ce qui concerne les informations personnelles reçues ou
            transférées conformément au(x) cadre(s) du bouclier de protection de
            la vie privée, Nom de l &lsquo;entreprise est soumis aux pouvoirs d
            &lsquo;enquête et d &lsquo;exécution de la Commission fédérale du
            commerce des États-Unis ( &lsquo;FTC &lsquo;). Dans certaines
            situations, nous pouvons être tenus de divulguer des informations
            personnelles en réponse à des demandes légales émanant d
            &lsquo;autorités publiques, notamment pour répondre à des exigences
            en matière de sécurité nationale ou d &lsquo;application de la loi.
            <br />
            Si vous avez des questions ou des préoccupations concernant la
            certification Privacy Shield de Nom de l &lsquo;entreprise, veuillez
            nous écrire aux coordonnées ci-dessous. Nous nous engageons à
            résoudre toute plainte ou tout litige concernant la collecte et l
            &lsquo;utilisation de vos informations personnelles dans le cadre du
            bouclier de protection de la vie privée. Toutefois, si vous avez une
            plainte non résolue en rapport avec notre certification, nous nous
            engageons à coopérer avec le panel établi par les autorités de
            protection des données (APD) de l &lsquo;UE, le commissaire à l
            &lsquo;information du Royaume-Uni et le commissaire fédéral suisse à
            la protection des données et à l &lsquo;information, selon le cas,
            et à nous conformer à l &lsquo;avis qu &lsquo;ils ont donné
            concernant la plainte. Cliquez ici pour obtenir la liste des
            autorités de protection des données de l &lsquo;UE. Toutefois, si
            vous avez une plainte non résolue en rapport avec notre
            certification, vous pouvez contacter notre prestataire indépendant
            de résolution des litiges basé dans l &lsquo;Union européenne aux
            États-Unis, nom du prestataire de résolution des litiges. Veuillez
            consulter le site URL du fournisseur de services de règlement des
            litiges pour plus d &lsquo;informations ou pour déposer une plainte.
            Ces services vous sont fournis gratuitement.
            <br />
            Dans des situations limitées, les personnes de l &lsquo;UE, du
            Royaume-Uni et de la Suisse peuvent demander réparation auprès du
            panel du bouclier de protection de la vie privée, un mécanisme d
            &lsquo;arbitrage contraignant.
            <br />
            Veuillez consulter les sections suivantes du présent avis de
            confidentialité pour plus de détails concernant la participation de
            Nom de l &lsquo;entrepriseau bouclier de protection de la vie privée
            UE-États-Unis et Suisse-États-Unis :
            <br />
            QUELLES SONT LES INFORMATIONS QUE NOUS RECUEILLONS ? Pour en savoir
            plus sur les types de données personnelles Nom de l
            &lsquo;entreprise recueille. COMMENT TRAITONS-NOUS VOS INFORMATIONS
            ? Pour en savoir plus sur les finalités pour lesquelles Nom de l
            &lsquo;entreprise recueille et utilise des informations personnelles
            vous concernant. QUAND ET AVEC QUI PARTAGEONS-NOUS VOS INFORMATIONS
            PERSONNELLES ? Pour en savoir plus sur le type ou l &lsquo;identité
            des tiers avec lesquels Nom de l &lsquo;entreprise divulgue des
            informations personnelles, et les raisons pour lesquelles nous le
            faisons. QUELS SONT VOS DROITS EN MATIÈRE DE PROTECTION DE LA VIE
            PRIVÉE ? Pour en savoir plus sur le droit des personnes à accéder à
            leurs données personnelles. 9. COMBIEN DE TEMPS CONSERVONS-NOUS VOS
            INFORMATIONS ? En bref : nous conservons vos informations aussi
            longtemps que nécessaire pour atteindre les objectifs décrits dans
            le présent avis de confidentialité, à moins que la loi n &lsquo;en
            dispose autrement.
            <br />
            Nous ne conserverons vos informations personnelles que pendant la
            durée nécessaire aux fins énoncées dans le présent avis de
            confidentialité, à moins qu &lsquo;une période de conservation plus
            longue ne soit requise ou autorisée par la loi (par exemple, pour
            des raisons fiscales, comptables ou d &lsquo;autres exigences
            légales). Aucune des finalités énoncées dans le présent avis n
            &lsquo;exige que nous conservions vos informations personnelles plus
            longtemps que la période pendant laquelle les utilisateurs ont un
            compte chez nous # mois après la résiliation du compte de l
            &lsquo;utilisateur # mois après le début de la période d
            &lsquo;inactivité du compte de l &lsquo;utilisateur autre.
            <br />
            Lorsque nous n &lsquo;avons plus de besoin commercial légitime de
            traiter vos informations personnelles, nous les supprimons ou les
            rendons anonymes ou, si cela n &lsquo;est pas possible (par exemple,
            parce que vos informations personnelles ont été stockées dans des
            archives de sauvegarde), nous les conservons en toute sécurité et
            les isolons de tout traitement ultérieur jusqu &lsquo;à ce que leur
            suppression soit possible.
            <br />
            10. COMMENT ASSURONS-NOUS LA SÉCURITÉ DE VOS INFORMATIONS ? En bref
            : nous visons à protéger vos informations personnelles grâce à un
            système de mesures de sécurité organisationnelles et techniques.
            <br />
            Nous avons mis en œuvre des mesures de sécurité techniques et
            organisationnelles appropriées et raisonnables conçues pour protéger
            la sécurité de toute information personnelle que nous traitons.
            Toutefois, malgré nos mesures de protection et nos efforts pour
            sécuriser vos informations, aucune transmission électronique sur l
            &lsquo;internet ou technologie de stockage de l &lsquo;information
            ne peut être garantie à 100 %, de sorte que nous ne pouvons pas
            promettre ou garantir que les pirates informatiques, les
            cybercriminels ou d &lsquo;autres tiers non autorisés ne seront pas
            en mesure de déjouer notre sécurité et de collecter, d
            &lsquo;accéder, de voler ou de modifier vos informations de manière
            inappropriée. Bien que nous fassions de notre mieux pour protéger
            vos informations personnelles, la transmission d &lsquo;informations
            personnelles vers et à partir de nos services se fait à vos propres
            risques. Vous ne devez accéder aux services que dans un
            environnement sécurisé.
            <br />
            11. RECUEILLONS-NOUS DES INFORMATIONS SUR LES MINEURS ? En bref :
            nous ne collectons pas sciemment de données auprès d &lsquo;enfants
            de moins de 18 ans et nous ne commercialisons pas nos produits
            auprès d &lsquo;eux.
            <br />
            Nous ne sollicitons pas sciemment de données auprès d &lsquo;enfants
            de moins de 18 ans et nous ne commercialisons pas nos services
            auprès d &lsquo;eux. En utilisant les services, vous déclarez que
            vous avez au moins 18 ans ou que vous êtes le parent ou le tuteur d
            &lsquo;un mineur et que vous consentez à ce que ce mineur utilise
            les services. Si nous apprenons que des informations personnelles
            concernant des utilisateurs de moins de 18 ans ont été collectées,
            nous désactiverons le compte et prendrons des mesures raisonnables
            pour supprimer rapidement ces données de nos registres. Si vous avez
            connaissance de données que nous aurions pu collecter auprès d
            &lsquo;enfants de moins de 18 ans, veuillez nous contacter à l
            &lsquo;adresse adresse électronique.
            <br />
            12. QUELS SONT VOS DROITS EN MATIÈRE DE PROTECTION DE LA VIE PRIVÉE
            ? En bref : dans certaines régions, telles que l &lsquo;Espace
            économique européen (EEE), le Royaume-Uni (RU) et le Canada, vous
            disposez de droits qui vous permettent d &lsquo;accéder plus
            facilement à vos informations personnelles et de mieux les
            contrôler. Vous pouvez à tout moment consulter, modifier ou résilier
            votre compte.
            <br />
            Dans certaines régions (comme l &lsquo;EEE, le Royaume-Uni et le
            Canada), vous disposez de certains droits en vertu des lois
            applicables en matière de protection des données. Il peut s
            &lsquo;agir du droit (i) de demander l &lsquo;accès à vos
            informations personnelles et d &lsquo;en obtenir une copie, (ii) de
            demander la rectification ou l &lsquo;effacement, (iii) de
            restreindre le traitement de vos informations personnelles et (iv)
            le cas échéant, de bénéficier de la portabilité des données. Dans
            certaines circonstances, vous pouvez également avoir le droit de
            vous opposer au traitement de vos informations personnelles. Vous
            pouvez faire une telle demande en nous contactant aux coordonnées
            indiquées dans la section &lsquo;COMMENT PEUT-ON NOUS CONTACTER AU
            SUJET DE LA PRÉSENTE NOTICE ?
            <br />
            Nous examinerons toute demande et y donnerons suite conformément aux
            lois applicables en matière de protection des données.
            <br />
            Si vous êtes situé dans l &lsquo;EEE ou au Royaume-Uni et que vous
            pensez que nous traitons illégalement vos informations personnelles,
            vous avez également le droit de vous plaindre auprès de votre
            autorité locale de contrôle de la protection des données. Vous
            trouverez leurs coordonnées ici : https: edpb.europa.eu about-edpb
            about-edpb members_en.
            <br />
            Si vous êtes situé en Suisse, les coordonnées des autorités chargées
            de la protection des données sont disponibles à l &lsquo;adresse
            suivante : https: www.edoeb.admin.ch edoeb en home.html.
            <br />
            Retrait du consentement : Si nous nous appuyons sur votre
            consentement pour traiter vos informations personnelles, qui peut
            être un consentement explicite et ou implicite en fonction de la loi
            applicable, vous avez le droit de retirer votre consentement à tout
            moment. Vous pouvez retirer votre consentement à tout moment en nous
            contactant à l &lsquo;aide des coordonnées fournies dans la section
            &lsquo;COMMENT PEUT-ON NOUS CONTACTER AU SUJET DE CET AVIS ? &lsquo;
            ci-dessous ou en mettant à jour vos préférences.
            <br />
            Toutefois, veuillez noter que cela n &lsquo;affectera pas la
            légalité du traitement avant son retrait, ni, lorsque la loi
            applicable le permet, le traitement de vos informations personnelles
            effectué sur la base de motifs de traitement légitimes autres que le
            consentement.
            <br />
            Désinscription des communications marketing et promotionnelles :
            Vous pouvez vous désabonner de nos communications marketing et
            promotionnelles à tout moment en cliquant sur le lien de
            désabonnement dans les courriels que nous envoyons, en répondant
            &lsquo;STOP &lsquo; ou &lsquo;UNSUBSCRIBE &lsquo; aux messages SMS
            que nous envoyons, Autre ou en nous contactant aux coordonnées
            indiquées dans la section &lsquo;COMMENT PEUT-ON NOUS CONTACTER AU
            SUJET DE LA PRÉSENTE NOTICE ?Vous serez alors retiré des listes de
            marketing - toutefois, nous pouvons encore communiquer avec vous,
            par exemple pour vous envoyer des messages liés au service qui sont
            nécessaires à la gestion et à l &lsquo;utilisation de votre compte,
            pour répondre à des demandes de service, ou à d &lsquo;autres fins
            non commerciales.
            <br />
            Informations sur le compte
            <br />
            Si vous souhaitez à tout moment revoir ou modifier les informations
            contenues dans votre compte ou résilier votre compte, vous pouvez le
            faire :
            <br />
            Connectez-vous aux paramètres de votre compte et mettez à jour votre
            compte d &lsquo;utilisateur. Contactez-nous en utilisant les
            informations de contact fournies. Autre
            <br />
            Si vous demandez la clôture de votre compte, nous désactiverons ou
            supprimerons votre compte et vos informations de nos bases de
            données actives. Toutefois, nous pouvons conserver certaines
            informations dans nos fichiers afin de prévenir la fraude, de
            résoudre des problèmes, de contribuer à des enquêtes, de faire
            respecter nos conditions légales et ou de nous conformer aux
            exigences légales applicables.
            <br />
            Cookies et technologies similaires : La plupart des navigateurs
            Internet sont configurés par défaut pour accepter les cookies. Si
            vous préférez, vous pouvez généralement choisir de configurer votre
            navigateur pour qu &lsquo;il supprime les cookies et les rejette. Si
            vous choisissez de supprimer les cookies ou de les rejeter, cela
            pourrait affecter certaines fonctionnalités ou certains services de
            nos services. Pour refuser la publicité basée sur les centres d
            &lsquo;intérêt diffusée par les annonceurs sur nos services, visitez
            le site http: www.aboutads.info choices . Pour de plus amples
            informations, veuillez consulter notre avis sur les cookies : Cookie
            Notice URL.
            <br />
            Si vous avez des questions ou des commentaires sur vos droits en
            matière de protection de la vie privée, vous pouvez nous envoyer un
            courriel à l &lsquo;adresse adresse électronique.
            <br />
            13. COMMANDES POUR LES DISPOSITIFS &lsquo;NE PAS SUIVRE La plupart
            des navigateurs web et certains systèmes d &lsquo;exploitation
            mobiles et applications mobiles comprennent une fonction ou un
            paramètre &lsquo;Do-Not-Track &lsquo; ( &lsquo;DNT &lsquo;) que vous
            pouvez activer pour signaler votre préférence en matière de
            protection de la vie privée, à savoir que les données relatives à
            vos activités de navigation en ligne ne doivent pas être surveillées
            et collectées. À ce stade, aucune norme technologique uniforme pour
            la reconnaissance et la mise en œuvre des signaux DNT n &lsquo;a été
            finalisée. Par conséquent, nous ne répondons pas actuellement aux
            signaux DNT du navigateur ou à tout autre mécanisme qui communique
            automatiquement votre choix de ne pas être suivi en ligne. Si une
            norme de suivi en ligne est adoptée et que nous devons la respecter
            à l &lsquo;avenir, nous vous informerons de cette pratique dans une
            version révisée du présent avis de confidentialité.
            <br />
            14. LES RÉSIDENTS DE CALIFORNIE ONT-ILS DES DROITS SPÉCIFIQUES EN
            MATIÈRE DE PROTECTION DE LA VIE PRIVÉE ? En bref : Oui, si vous
            résidez en Californie, vous bénéficiez de droits spécifiques
            concernant l &lsquo;accès à vos informations personnelles.
            <br />
            La section 1798.83 du code civil californien, également connue sous
            le nom de loi &lsquo;Shine The Light &lsquo;, permet à nos
            utilisateurs qui résident en Californie de nous demander et d
            &lsquo;obtenir gratuitement, une fois par an, des informations sur
            les catégories d &lsquo;informations personnelles (le cas échéant)
            que nous avons divulguées à des tiers à des fins de marketing
            direct, ainsi que les noms et adresses de tous les tiers avec
            lesquels nous avons partagé des informations personnelles au cours
            de l &lsquo;année civile qui précède immédiatement. Si vous résidez
            en Californie et que vous souhaitez faire une telle demande,
            veuillez nous la soumettre par écrit en utilisant les coordonnées
            fournies ci-dessous.
            <br />
            Si vous avez moins de 18 ans, que vous résidez en Californie et que
            vous disposez d &lsquo;un compte enregistré auprès des services,
            vous avez le droit de demander la suppression des données
            indésirables que vous publiez sur les services. Pour demander la
            suppression de ces données, veuillez nous contacter en utilisant les
            coordonnées indiquées ci-dessous et en indiquant l &lsquo;adresse
            électronique associée à votre compte ainsi qu &lsquo;une déclaration
            indiquant que vous résidez en Californie. Nous ferons en sorte que
            les données ne soient pas affichées publiquement sur les services,
            mais sachez que les données peuvent ne pas être complètement ou
            intégralement supprimées de tous nos systèmes (par exemple,
            sauvegardes, etc.).
            <br />
            Avis de confidentialité de l &lsquo;ACCP
            <br />
            Le code de réglementation californien définit un &lsquo;résident
            &lsquo; comme suit : (1) toute personne physique qui se trouve dans
            l &lsquo;État de Californie dans un but autre que temporaire ou
            transitoire et (2) toute personne physique domiciliée dans l
            &lsquo;État de Californie qui se trouve en dehors de l &lsquo;État
            de Californie à des fins temporaires ou transitoires. Toutes les
            autres personnes sont définies comme des &lsquo;non-résidents
            &lsquo;. Si cette définition de &lsquo;résident &lsquo; s
            &lsquo;applique à vous, nous devons respecter certains droits et
            obligations concernant vos informations personnelles. Quelles
            catégories d &lsquo;informations personnelles recueillons-nous ?
            Nous avons collecté les catégories suivantes d &lsquo;informations
            personnelles au cours des douze (12) derniers mois :
            <br />
            Catégorie Exemples Recueil
            <br />
            Catégorie Exemples Recueil
            <br />
            <br /> A. Identifiants Coordonnées, telles que le nom réel, le
            pseudonyme, l &lsquo;adresse postale, le numéro de téléphone fixe ou
            mobile, l &lsquo;identifiant personnel unique, l &lsquo;identifiant
            en ligne, l &lsquo;adresse de protocole Internet, l &lsquo;adresse
            électronique et le nom du compte. OUI NON
            <br /> B. Catégories d &lsquo;informations personnelles énumérées
            dans la loi californienne sur les dossiers des clients Nom,
            coordonnées, formation, emploi, antécédents professionnels et
            informations financières OUI NON
            <br /> C. Caractéristiques de classification protégées en vertu de
            la législation californienne ou fédérale Sexe et date de naissance
            OUI NON
            <br /> D. Informations commerciales Informations sur les
            transactions, historique des achats, détails financiers et
            informations sur les paiements OUI NON
            <br /> E. Informations biométriques Empreintes digitales et vocales
            OUI NON
            <br /> F. Internet ou toute autre activité de réseau similaire
            Historique de navigation, historique de recherche, comportement en
            ligne, données d &lsquo;intérêt et interactions avec nos sites web,
            applications, systèmes et publicités, ainsi qu &lsquo;avec d
            &lsquo;autres sites web, applications, systèmes et publicités. OUI
            NON
            <br /> G. Données de géolocalisation Emplacement de l
            &lsquo;appareil OUI NON
            <br /> H. Informations sonores, électroniques, visuelles,
            thermiques, olfactives ou similaires Images et enregistrements
            audio, vidéo ou téléphoniques créés dans le cadre de nos activités
            commerciales OUI NON
            <br /> I. Informations professionnelles ou liées à l &lsquo;emploi
            Coordonnées professionnelles afin de vous fournir nos services au
            niveau professionnel ou titre du poste, antécédents professionnels
            et qualifications professionnelles si vous postulez à un emploi chez
            nous. OUI NON
            <br /> J. Informations sur l &lsquo;éducation Dossiers des étudiants
            et informations du répertoire OUI NON
            <br /> K. Déductions tirées d &lsquo;autres informations à caractère
            personnel Déductions tirées de l &lsquo;une des informations
            personnelles collectées énumérées ci-dessus pour créer un profil ou
            un résumé concernant, par exemple, les préférences et les
            caractéristiques d &lsquo;une personne. OUI NON
            <br /> L. Informations personnelles sensibles Informations de
            connexion au compte, permis de conduire, données relatives à la
            santé, géolocalisation précise, origine raciale ou ethnique,
            croyances religieuses ou philosophiques, vie sexuelle ou orientation
            sexuelle. OUI NON
            <br />
            Nous utiliserons et conserverons les informations personnelles
            collectées dans la mesure où cela est nécessaire pour fournir les
            services ou pour :
            <br /> Catégorie A - Période de conservation
            <br /> Catégorie B - Période de conservation
            <br /> Catégorie C - Période de conservation
            <br /> Catégorie D - Période de conservation
            <br /> Catégorie E - Période de conservation
            <br /> Catégorie F - Période de conservation
            <br /> Catégorie G - Période de conservation
            <br /> Catégorie H - Période de conservation
            <br /> Catégorie I - Période de conservation
            <br /> Catégorie J - Période de conservation
            <br /> Catégorie K - Période de conservation
            <br /> Catégorie L - Période de conservation Les informations de
            catégorie L peuvent être utilisées ou divulguées à un prestataire de
            services ou à un contractant à des fins supplémentaires et
            spécifiques. Vous avez le droit de limiter l &lsquo;utilisation ou
            la divulgation de vos informations personnelles sensibles.
            <br />
            Nous pouvons également collecter d &lsquo;autres informations
            personnelles en dehors de ces catégories lorsque vous interagissez
            avec nous en personne, en ligne, par téléphone ou par courrier dans
            le cadre de.. :
            <br />
            Recevoir de l &lsquo;aide par l &lsquo;intermédiaire de nos canaux d
            &lsquo;assistance à la clientèle ; la participation à des enquêtes
            ou à des concours auprès des clients ; et Faciliter la fourniture de
            nos services et répondre à vos demandes. Comment utilisons-nous et
            partageons-nous vos informations personnelles ?
            <br />
            Nom de l &lsquo;entreprise recueille et partage vos informations
            personnelles par l &lsquo;intermédiaire de :
            <br />
            Cookies de ciblage marketing Cookies pour les médias sociaux Balises
            Pixels Tags Redirections par clic : Redirections par clic Plugins
            pour les médias sociaux : Plugins de médias sociaux. Nous utilisons
            des fonctionnalités de médias sociaux, telles qu &lsquo;un bouton
            &lsquo;J &lsquo;aime &lsquo;, et des widgets, tels qu &lsquo;un
            bouton &lsquo;Partager &lsquo;, dans nos services. Ces
            fonctionnalités peuvent traiter votre adresse IP (Internet Protocol)
            et suivre la page que vous visitez sur notre site web. Nous pouvons
            placer un cookie pour permettre à la fonctionnalité de fonctionner
            correctement. Si vous êtes connecté à une certaine plateforme de
            médias sociaux et que vous interagissez avec un widget ou un bouton
            appartenant à cette plateforme de médias sociaux, cette information
            peut être enregistrée dans votre profil de cette plateforme de
            médias sociaux. Pour éviter cela, vous devez vous déconnecter de
            cette plateforme de médias sociaux avant d &lsquo;accéder aux
            services ou de les utiliser. Les fonctionnalités des médias sociaux
            et les widgets peuvent être hébergés par un tiers ou directement sur
            nos services. Vos interactions avec ces fonctionnalités sont régies
            par les avis de confidentialité des entreprises qui les fournissent.
            En cliquant sur l &lsquo;un de ces boutons, vous acceptez l
            &lsquo;utilisation de ce plugin et, par conséquent, le transfert d
            &lsquo;informations personnelles au service de médias sociaux
            correspondant. Nous n &lsquo;avons aucun contrôle sur l
            &lsquo;essence et l &lsquo;étendue de ces données transmises ou sur
            leur traitement supplémentaire. Autre Vous trouverez de plus amples
            informations sur nos pratiques en matière de collecte et de partage
            des données dans le présent avis de confidentialité et dans notre
            avis sur les cookies : Cookie Notice URL.
            <br />
            Vous pouvez vous opposer à la vente ou au partage de vos
            informations personnelles en désactivant les cookies dans les
            paramètres de préférence des cookies et en cliquant sur le lien Ne
            pas vendre ou partager mes informations personnelles sur notre page
            d &lsquo;accueil.
            <br />
            Vous pouvez nous contacter par courrier électronique à l
            &lsquo;adresse Adresse électronique, en appelant le numéro gratuit
            Numéro de téléphone, en visitant le URL du formulaire de contact ou
            en vous référant aux coordonnées figurant au bas du présent
            document.
            <br />
            Si vous utilisez un agent autorisé pour exercer votre droit de
            retrait, nous pouvons refuser une demande si l &lsquo;agent autorisé
            ne fournit pas la preuve qu &lsquo;il a été valablement autorisé à
            agir en votre nom.
            <br />
            Vos informations seront-elles communiquées à d &lsquo;autres
            personnes ?
            <br />
            Nous pouvons divulguer vos informations personnelles à nos
            fournisseurs de services conformément à un contrat écrit entre nous
            et chaque fournisseur de services. Chaque prestataire de services
            est une entité à but lucratif qui traite les informations en notre
            nom, en respectant les mêmes obligations strictes de protection de
            la vie privée que celles imposées par la CCPA.
            <br />
            Nous pouvons utiliser vos informations personnelles pour nos propres
            besoins commerciaux, par exemple pour entreprendre des recherches
            internes à des fins de développement technologique et de
            démonstration. Cela n &lsquo;est pas considéré comme une
            &lsquo;vente &lsquo; de vos informations personnelles.
            <br />
            Au cours des douze (12) derniers mois, Nom de l &lsquo;entreprise a
            divulgué les catégories suivantes d &lsquo;informations à caractère
            personnel à des tiers à des fins professionnelles ou commerciales :
            <br />
            Catégorie A. Identifiants, tels que les coordonnées (nom réel,
            pseudonyme, adresse postale, numéro de téléphone fixe ou mobile,
            identifiant personnel unique, identifiant en ligne, adresse de
            protocole Internet, adresse électronique et nom de compte).
            Catégorie B. Informations personnelles, telles que définies dans la
            loi californienne sur les dossiers des clients, comme votre nom, vos
            coordonnées, votre formation, votre emploi, vos antécédents
            professionnels et vos informations financières. Catégorie C.
            Caractéristiques des classifications protégées par la loi
            californienne ou fédérale, telles que le sexe ou la date de
            naissance. Catégorie D. Informations commerciales, telles que les
            informations sur les transactions, l &lsquo;historique des achats,
            les données financières et les informations sur les paiements.
            Catégorie E. Informations biométriques, telles que les empreintes
            digitales et vocales. Catégorie F. Informations relatives à l
            &lsquo;activité sur Internet ou sur d &lsquo;autres réseaux
            électroniques, telles que l &lsquo;historique de navigation, l
            &lsquo;historique de recherche, le comportement en ligne, les
            données d &lsquo;intérêt et les interactions avec nos sites web,
            applications, systèmes et publicités, ainsi qu &lsquo;avec d
            &lsquo;autres sites web, applications, systèmes et publicités.
            Catégorie G. Données de géolocalisation, telles que l
            &lsquo;emplacement de l &lsquo;appareil. Catégorie H. Informations
            audio, électroniques, visuelles et similaires, telles que des images
            et des enregistrements audio, vidéo ou d &lsquo;appels créés dans le
            cadre de nos activités commerciales. Catégorie I. Informations
            professionnelles ou liées à l &lsquo;emploi, telles que les
            coordonnées de l &lsquo;entreprise afin de vous fournir nos services
            au niveau de l &lsquo;entreprise ou l &lsquo;intitulé du poste, les
            antécédents professionnels et les qualifications professionnelles si
            vous postulez à un emploi chez nous. Catégorie J. Informations
            relatives à l &lsquo;éducation, telles que les dossiers des
            étudiants et les informations de l &lsquo;annuaire. Catégorie K.
            Inférences tirées de toute information personnelle énumérée
            ci-dessus pour créer un profil ou un résumé concernant, par exemple,
            les préférences et les caractéristiques d &lsquo;une personne.
            Catégorie L. Informations personnelles sensibles, telles que les
            informations de connexion à un compte, les permis de conduire, les
            données relatives à la santé, la géolocalisation précise, l
            &lsquo;origine raciale ou ethnique, les croyances religieuses ou
            philosophiques, la vie sexuelle ou l &lsquo;orientation sexuelle.
            Les catégories de tiers auxquels nous avons divulgué des
            informations personnelles à des fins professionnelles ou
            commerciales figurent à la rubrique &lsquo;QUAND ET AVEC QUI
            PARTAGEONS-NOUS VOS INFORMATIONS PERSONNELLES ?
            <br />
            Au cours des douze (12) derniers mois, Nom de l &lsquo;entreprise n
            &lsquo;a pas vendu ou partagé d &lsquo;informations personnelles
            avec des tiers à des fins professionnelles ou commerciales. Au cours
            des douze (12) derniers mois, Nom de l &lsquo;entreprise a vendu ou
            partagé les catégories suivantes d &lsquo;informations personnelles
            avec des tiers :
            <br />
            Catégorie A. Identifiants, tels que les coordonnées, comme le nom
            réel, le pseudonyme, l &lsquo;adresse postale, le numéro de
            téléphone fixe ou mobile, l &lsquo;identifiant personnel unique, l
            &lsquo;identifiant en ligne, l &lsquo;adresse de protocole Internet,
            l &lsquo;adresse de courrier électronique et le nom du compte.
            Catégorie B. Informations personnelles, telles que définies dans la
            loi californienne sur les dossiers des clients, comme votre nom, vos
            coordonnées, votre formation, votre emploi, vos antécédents
            professionnels et vos informations financières. Catégorie C.
            Caractéristiques des classifications protégées par la loi
            californienne ou fédérale, telles que le sexe ou la date de
            naissance. Catégorie D. Informations commerciales, telles que les
            informations sur les transactions, l &lsquo;historique des achats,
            les données financières et les informations sur les paiements.
            Catégorie E. Informations biométriques, telles que les empreintes
            digitales et vocales. Catégorie F. Informations relatives à l
            &lsquo;activité sur Internet ou sur d &lsquo;autres réseaux
            électroniques, telles que l &lsquo;historique de navigation, l
            &lsquo;historique de recherche, le comportement en ligne, les
            données d &lsquo;intérêt et les interactions avec nos sites web,
            applications, systèmes et publicités, ainsi qu &lsquo;avec d
            &lsquo;autres sites web, applications, systèmes et publicités.
            Catégorie G. Données de géolocalisation, telles que l
            &lsquo;emplacement de l &lsquo;appareil. Catégorie H. Informations
            audio, électroniques, visuelles et similaires, telles que des images
            et des enregistrements audio, vidéo ou d &lsquo;appels créés dans le
            cadre de nos activités commerciales. Catégorie I. Informations
            professionnelles ou liées à l &lsquo;emploi, telles que les
            coordonnées de l &lsquo;entreprise afin de vous fournir nos services
            au niveau de l &lsquo;entreprise ou l &lsquo;intitulé du poste, les
            antécédents professionnels et les qualifications professionnelles si
            vous postulez à un emploi chez nous. Catégorie J. Informations
            relatives à l &lsquo;éducation, telles que les dossiers des
            étudiants et les informations de l &lsquo;annuaire. Catégorie K.
            Inférences tirées de toute information personnelle énumérée
            ci-dessus pour créer un profil ou un résumé concernant, par exemple,
            les préférences et les caractéristiques d &lsquo;une personne.
            Catégorie L. Informations personnelles sensibles, telles que les
            informations de connexion à un compte, les permis de conduire, les
            données relatives à la santé, la géolocalisation précise, l
            &lsquo;origine raciale ou ethnique, les croyances religieuses ou
            philosophiques, la vie sexuelle ou l &lsquo;orientation sexuelle.
            Les catégories de tiers auxquels nous avons vendu des informations
            personnelles sont les suivantes :
            <br />
            Réseaux publicitaires Programmes de marketing d &lsquo;affiliation
            Services d &lsquo;analyse de données Plateformes de reciblage
            Réseaux sociaux Services d &lsquo;enregistrement et d
            &lsquo;authentification des comptes d &lsquo;utilisateurs Autre Les
            catégories de tiers avec lesquels nous partageons des informations
            personnelles sont les suivantes :
            <br />
            Réseaux publicitaires Programmes de marketing d &lsquo;affiliation
            Services d &lsquo;analyse de données Plateformes de reciblage
            Réseaux sociaux Services d &lsquo;enregistrement et d
            &lsquo;authentification des comptes d &lsquo;utilisateurs Autre Vos
            droits concernant vos données personnelles
            <br />
            Droit de demander l &lsquo;effacement des données - Demande d
            &lsquo;effacement
            <br />
            Vous pouvez demander la suppression de vos informations
            personnelles. Si vous nous demandez de supprimer vos informations
            personnelles, nous respecterons votre demande et supprimerons vos
            informations personnelles, sous réserve de certaines exceptions
            prévues par la loi, telles que (mais sans s &lsquo;y limiter) l
            &lsquo;exercice par un autre consommateur de son droit à la liberté
            d &lsquo;expression, nos exigences de conformité résultant d
            &lsquo;une obligation légale, ou tout traitement qui peut être
            nécessaire pour se protéger contre des activités illégales.
            <br />
            Droit d &lsquo;être informé - Demande de savoir
            <br />
            Selon les circonstances, vous avez le droit de savoir :
            <br />
            si nous collectons et utilisons vos informations personnelles ; les
            catégories d &lsquo;informations personnelles que nous collectons ;
            les finalités pour lesquelles les informations personnelles
            collectées sont utilisées ; si nous vendons ou partageons des
            informations personnelles avec des tiers ; les catégories d
            &lsquo;informations personnelles que nous avons vendues, partagées
            ou divulguées à des fins commerciales ; les catégories de tiers
            auxquels les informations personnelles ont été vendues, partagées ou
            divulguées à des fins commerciales ; l &lsquo;objectif professionnel
            ou commercial de la collecte, du partage ou de la vente des
            informations personnelles ; et les informations personnelles
            spécifiques que nous avons recueillies à votre sujet. Conformément à
            la législation applicable, nous ne sommes pas obligés de fournir ou
            de supprimer des informations sur les consommateurs qui sont
            dépersonnalisées en réponse à une demande du consommateur ou de
            ré-identifier des données individuelles pour vérifier une demande du
            consommateur.
            <br />
            Droit à la non-discrimination dans l &lsquo;exercice des droits du
            consommateur en matière de protection de la vie privée
            <br />
            Nous ne ferons pas de discrimination à votre encontre si vous
            exercez vos droits en matière de protection de la vie privée.
            <br />
            Droit de limiter l &lsquo;utilisation et la divulgation d
            &lsquo;informations personnelles sensibles
            <br />
            Nous ne traitons pas les informations personnelles sensibles des
            consommateurs. Si l &lsquo;entreprise recueille l &lsquo;un des
            éléments suivants : les informations relatives à la sécurité
            sociale, les permis de conduire, les cartes d &lsquo;identité
            nationales, les numéros de passeport informations de connexion au
            compte les numéros de carte de crédit, les informations sur les
            comptes financiers ou les informations d &lsquo;identification
            permettant d &lsquo;accéder à ces comptes géolocalisation précise l
            &lsquo;origine raciale ou ethnique, les croyances religieuses ou
            philosophiques, l &lsquo;appartenance à un syndicat le contenu des
            courriels et des textes, à moins que l &lsquo;entreprise ne soit le
            destinataire prévu de la communication les données génétiques, les
            données biométriques et les données relatives à la santé les données
            relatives à l &lsquo;orientation sexuelle et à la vie sexuelle vous
            avez le droit de demander à cette entreprise de limiter l
            &lsquo;utilisation de vos informations personnelles sensibles à l
            &lsquo;usage nécessaire à l &lsquo;exécution des services.
            <br />
            Une fois que l &lsquo;entreprise a reçu votre demande, elle n
            &lsquo;est plus autorisée à utiliser ou à divulguer vos informations
            personnelles sensibles à d &lsquo;autres fins, sauf si vous donnez
            votre accord pour l &lsquo;utilisation ou la divulgation d
            &lsquo;informations personnelles sensibles à d &lsquo;autres fins.
            <br />
            Veuillez noter que les informations personnelles sensibles qui sont
            collectées ou traitées sans avoir pour objectif de déduire des
            caractéristiques d &lsquo;un consommateur ne sont pas couvertes par
            ce droit, de même que les informations accessibles au public.
            <br />
            Pour exercer votre droit de limiter l &lsquo;utilisation et la
            divulgation d &lsquo;informations personnelles sensibles, veuillez
            envoyer un courriel à adresse électronique ou visiter le site URL du
            formulaire DSAR : URL du formulaire DSAR.
            <br />
            Processus de vérification
            <br />
            Dès réception de votre demande, nous devrons vérifier votre identité
            afin de déterminer si vous êtes bien la personne au sujet de
            laquelle nous disposons d &lsquo;informations dans notre système.
            Ces efforts de vérification nous amènent à vous demander de fournir
            des informations afin de pouvoir les comparer à celles que vous nous
            avez déjà fournies. Par exemple, selon le type de demande que vous
            soumettez, nous pouvons vous demander de fournir certaines
            informations afin de pouvoir les comparer aux informations que nous
            avons déjà dans nos dossiers, ou nous pouvons vous contacter par le
            biais d &lsquo;une méthode de communication (par exemple, le
            téléphone ou le courrier électronique) que vous nous avez déjà
            fournie. Nous pouvons également utiliser d &lsquo;autres méthodes de
            vérification si les circonstances l &lsquo;exigent. Nous n
            &lsquo;utiliserons les informations personnelles fournies dans votre
            demande que pour vérifier votre identité ou votre autorisation à
            formuler la demande. Dans la mesure du possible, nous éviterons de
            vous demander des informations supplémentaires à des fins de
            vérification. Toutefois, si nous ne pouvons pas vérifier votre
            identité à partir des informations que nous détenons déjà, nous
            pouvons vous demander de fournir des informations supplémentaires
            afin de vérifier votre identité et à des fins de sécurité ou de
            prévention de la fraude. Nous supprimerons ces informations
            supplémentaires dès que nous aurons fini de vérifier votre identité.
            Autres droits en matière de protection de la vie privée
            <br />
            Vous pouvez vous opposer au traitement de vos données personnelles.
            Vous pouvez demander la rectification de vos données personnelles si
            elles sont incorrectes ou si elles ne sont plus pertinentes, ou
            demander à limiter le traitement de ces informations. Vous pouvez
            désigner un agent autorisé pour effectuer en votre nom une demande
            au titre de la CCPA. Nous pouvons refuser une demande émanant d
            &lsquo;un agent autorisé qui ne fournit pas la preuve qu &lsquo;il a
            été valablement autorisé à agir en votre nom conformément à la CCPA.
            Vous pouvez demander à ne plus vendre ou partager vos informations
            personnelles avec des tiers. Dès réception d &lsquo;une demande d
            &lsquo;exclusion, nous y donnerons suite dès que possible, mais au
            plus tard dans les quinze (15) jours suivant la date de soumission
            de la demande. Pour exercer ces droits, vous pouvez nous contacter
            par courrier électronique à l &lsquo;adresse Adresse électronique,
            en appelant le numéro gratuit Numéro de téléphone, en visitant URL
            du formulaire de contact, ou en vous référant aux coordonnées
            figurant au bas du présent document. Si vous avez une plainte à
            formuler concernant la manière dont nous traitons vos données, nous
            aimerions que vous nous en fassiez part.
            <br />
            Incitations financières &lsquo;Incitation financière &lsquo; :
            programme, avantage ou autre offre, y compris les paiements aux
            consommateurs à titre de compensation, pour la divulgation, la
            suppression, le partage ou la vente d &lsquo;informations à
            caractère personnel. La loi autorise les incitations financières ou
            les différences de prix ou de service si elles sont raisonnablement
            liées à la valeur des données du consommateur. L &lsquo;entreprise
            doit être en mesure d &lsquo;expliquer comment l &lsquo;incitation
            financière ou la différence de prix ou de service est
            raisonnablement liée à la valeur des données du consommateur. L
            &lsquo;explication doit comprendre une estimation de bonne foi de la
            valeur des données du consommateur qui constituent la base de l
            &lsquo;incitation financière ou de la différence de prix ou de
            service ; et une description de la méthode utilisée par l
            &lsquo;entreprise pour calculer la valeur des données du
            consommateur. Nous pouvons décider d &lsquo;offrir une incitation
            financière (par exemple, une différence de prix ou de service) en
            échange de la conservation, de la vente ou du partage des
            informations personnelles d &lsquo;un consommateur.
            <br />
            Si nous décidons d &lsquo;offrir une incitation financière, nous
            vous en informerons et vous expliquerons la différence de prix,
            ainsi que les conditions matérielles de l &lsquo;incitation
            financière ou de la différence de prix ou de service, y compris les
            catégories d &lsquo;informations personnelles concernées par l
            &lsquo;incitation financière ou la différence de prix ou de service.
            <br />
            Si vous choisissez de participer à l &lsquo;incitation financière,
            vous pouvez vous en retirer à tout moment en nous envoyant un
            courrier électronique à l &lsquo;adresse adresse électronique, en
            nous appelant au numéro de téléphone gratuit numéro de téléphone, en
            visitant le site URL du formulaire de contact, ou en vous référant
            aux coordonnées figurant au bas du présent document.
            <br />
            Métriques
            <br />
            Les données relatives à toutes les demandes de CCPA reçues au cours
            de l &lsquo;année civile précédente peuvent être consultées ici :
            URL des mesures.
            <br />
            15. LES RÉSIDENTS DE VIRGINIE ONT-ILS DES DROITS SPÉCIFIQUES EN
            MATIÈRE DE PROTECTION DE LA VIE PRIVÉE ? En bref : Oui, si vous
            résidez en Virginie, vous pouvez bénéficier de droits spécifiques
            concernant l &lsquo;accès à vos informations personnelles et leur
            utilisation.
            <br />
            Avis de confidentialité de la CDPA de Virginie En vertu de la loi de
            Virginie sur la protection des données des consommateurs (CDPA) : Le
            terme &lsquo;consommateur &lsquo; désigne une personne physique
            résidant dans le Commonwealth et agissant uniquement dans un
            contexte individuel ou domestique. Il ne s &lsquo;agit pas d
            &lsquo;une personne physique agissant dans un contexte commercial ou
            d &lsquo;emploi. On entend par &lsquo;données à caractère personnel
            &lsquo; toute information liée ou pouvant raisonnablement être liée
            à une personne physique identifiée ou identifiable. &lsquo;Les
            données à caractère personnel ne comprennent pas les données
            dépersonnalisées ni les informations accessibles au public.
            &lsquo;Vente de données à caractère personnel &lsquo; : l
            &lsquo;échange de données à caractère personnel contre une
            contrepartie monétaire. Si cette définition du &lsquo;consommateur
            &lsquo; s &lsquo;applique à vous, nous devons respecter certains
            droits et obligations concernant vos données à caractère personnel.
            Les informations que nous recueillons, utilisons et divulguons à
            votre sujet varient en fonction de la manière dont vous interagissez
            avec Nom de l &lsquo;entreprise et nos services. Pour en savoir
            plus, veuillez consulter les sections suivantes ci-dessus :
            <br />
            1. QUELLES SONT LES INFORMATIONS QUE NOUS RECUEILLONS ? 2. COMMENT
            TRAITONS-NOUS VOS INFORMATIONS ? 4. QUAND ET AVEC QUI
            PARTAGEONS-NOUS VOS INFORMATIONS PERSONNELLES ? Vos droits
            concernant vos données personnelles
            <br />
            Droit d &lsquo;être informé si nous traitons ou non vos données
            personnelles Droit d &lsquo;accès aux données personnelles Droit de
            corriger les inexactitudes dans vos données personnelles Droit de
            demander la suppression de vos données personnelles Droit d
            &lsquo;obtenir une copie des données personnelles que vous avez
            précédemment partagées avec nous Droit de refuser le traitement de
            vos données à caractère personnel si elles sont utilisées à des fins
            de publicité ciblée, de vente de données à caractère personnel ou de
            profilage en vue de décisions produisant des effets juridiques ou
            des effets similaires significatifs ( &lsquo;profilage &lsquo;
            &lsquo;profiling &lsquo;). Nom de l &lsquo;entreprise n &lsquo;a pas
            vendu de données à caractère personnel à des tiers à des fins
            professionnelles ou commerciales. À l &lsquo;avenir, Nom de l
            &lsquo;entreprise ne vendra pas de données à caractère personnel
            appartenant aux visiteurs du site web, aux utilisateurs et à d
            &lsquo;autres consommateurs. La société Nom de la société ne vend
            pas de données à caractère personnel à des tiers et ne traite pas de
            données à caractère personnel à des fins de publicité ciblée.
            Veuillez consulter la section suivante pour savoir comment vous
            pouvez vous opposer à la vente ou au partage de vos données
            personnelles à des fins de publicité ciblée ou de profilage.
            <br />
            Exercer les droits prévus par la CDPA de Virginie
            <br />
            Vous trouverez de plus amples informations sur nos pratiques en
            matière de collecte et de partage des données dans le présent avis
            de confidentialité et dans notre avis sur les cookies : Cookie
            Notice URL. Vous pouvez vous opposer à la vente de vos données
            personnelles, à la publicité ciblée ou au profilage en désactivant
            les cookies dans les paramètres de préférence des cookies. Vous
            pouvez nous contacter par courrier électronique à l &lsquo;adresse
            Adresse électronique, en visitant URL du formulaire de contact, ou
            en vous référant aux coordonnées figurant au bas du présent
            document. Si vous utilisez un agent autorisé pour exercer vos
            droits, nous pouvons refuser une demande si l &lsquo;agent autorisé
            ne fournit pas la preuve qu &lsquo;il a été valablement autorisé à
            agir en votre nom. Processus de vérification Nous pouvons vous
            demander de fournir des informations supplémentaires raisonnablement
            nécessaires pour vérifier votre demande et celle de votre
            consommateur. Si vous soumettez la demande par l
            &lsquo;intermédiaire d &lsquo;un agent autorisé, il se peut que nous
            devions recueillir des informations supplémentaires pour vérifier
            votre identité avant de traiter votre demande. Dès réception de
            votre demande, nous y répondrons sans délai excessif, mais dans tous
            les cas, dans les quarante-cinq (45) jours suivant la réception de
            la demande. Le délai de réponse peut être prolongé une fois de
            quarante-cinq (45) jours supplémentaires lorsque cela est
            raisonnablement nécessaire. Nous vous informerons de cette
            prolongation dans le délai de réponse initial de 45 jours, ainsi que
            de la raison de cette prolongation. Droit de recours Si nous
            refusons de donner suite à votre demande, nous vous informerons de
            notre décision et des raisons qui l &lsquo;ont motivée. Si vous
            souhaitez faire appel de notre décision, veuillez nous envoyer un
            courriel à l &lsquo;adresse adresse électronique. Dans les soixante
            (60) jours suivant la réception d &lsquo;un recours, nous vous
            informerons par écrit de toute mesure prise ou non en réponse au
            recours, y compris une explication écrite des raisons de nos
            décisions. Si votre recours est rejeté, vous pouvez contacter le
            procureur général pour déposer une plainte.
            <br />
            16. LE PRÉSENT AVIS EST-IL MIS À JOUR ? En bref : Oui, nous mettrons
            à jour cet avis si nécessaire pour rester en conformité avec les
            lois en vigueur.
            <br />
            Nous pouvons mettre à jour le présent avis de confidentialité de
            temps à autre. La version mise à jour sera indiquée par une date de
            mise à jour &lsquo;Révisé &lsquo; et la version mise à jour sera
            effective dès qu &lsquo;elle sera accessible. Si nous apportons des
            modifications importantes au présent avis de confidentialité, nous
            vous en informerons soit en affichant de manière visible un avis de
            ces modifications, soit en vous envoyant directement une
            notification. Nous vous encourageons à consulter régulièrement le
            présent avis de confidentialité afin de vous tenir informé de la
            manière dont nous protégeons vos informations. 17. COMMENT
            POUVEZ-VOUS NOUS CONTACTER AU SUJET DE CET AVIS ? Si vous avez des
            questions ou des commentaires sur le présent avis, vous pouvez
            contacter notre délégué à la protection des données (DPD), Nom du
            DPD, par courrier électronique à Adresse électronique, par téléphone
            à Numéro de téléphone, ou par courrier à :
            <br />
            Nom de l &lsquo;entreprise Nom du DPD Adresse Ville, État, Code
            postal Pays
            <br />
            Si vous résidez dans l &lsquo;Espace économique européen, le
            &lsquo;contrôleur de données &lsquo; de vos informations
            personnelles est Nom de l &lsquo;entreprise. Nom de la société a
            désigné Nom du représentant EEE pour être son représentant dans l
            &lsquo;EEE. Vous pouvez les contacter directement au sujet du
            traitement de vos informations par Nom de l &lsquo;entreprise, par
            courrier électronique à Adresse électronique, en visitant URL du
            représentant EEE, par téléphone à Numéro de téléphone, ou par
            courrier à :
            <br />
            Adresse Ville, État, Code postal Pays
            <br />
            Si vous résidez au Royaume-Uni, le &lsquo;contrôleur de données
            &lsquo; de vos informations personnelles est Nom de l
            &lsquo;entreprise. Nom de l &lsquo;entreprise a désigné Nom du
            représentant au Royaume-Uni pour être son représentant au
            Royaume-Uni. Vous pouvez les contacter directement au sujet du
            traitement de vos informations par Nom de la société, par courrier
            électronique à Adresse électronique, en visitant URL du représentant
            au Royaume-Uni, par téléphone à Numéro de téléphone, ou par courrier
            à :
            <br />
            Adresse Ville, État, Code postal Pays
            <br />
            Si vous avez d &lsquo;autres questions ou commentaires, vous pouvez
            également nous contacter par courrier à l &lsquo;adresse suivante :
            <br />
            Nom de l &lsquo;entreprise Adresse Ville, État, Code postal Pays
            Téléphone : Numéro de téléphone Fax : Numéro de fax
            <br />
            18. COMMENT POUVEZ-VOUS CONSULTER, METTRE À JOUR OU SUPPRIMER LES
            DONNÉES QUE NOUS COLLECTONS AUPRÈS DE VOUS ? En fonction des lois
            applicables dans votre pays, vous pouvez avoir le droit de demander
            l &lsquo;accès aux informations personnelles que nous recueillons
            auprès de vous, de modifier ces informations ou de les supprimer
            dans certaines circonstances. Pour demander la révision, la mise à
            jour ou la suppression de vos informations personnelles, veuillez
            consulter le site : URL du formulaire DSAR.
          </div>
          <IconButton
            size="sm"
            variant="text"
            className="!absolute right-3.5 top-3.5"
            onClick={handleOpen}
          >
            <XMarkIcon className="h-4 w-4 stroke-2" />
          </IconButton>
        </DialogHeader>
        <DialogBody className="space-y-4 px-2">
          {/* <input type="checkbox" onChange={handleChange}  />
             <p>The checkbox is {isChecked ? "checked" : "unchecked"}</p>
             */}
          <div className="flex flex items-start">
            {isVisible && (
              <div>
                <input
                  type="checkbox"
                  readOnly
                  checked={checked}
                  onChange={(e) => setChecked(e.target.checked)}
                  className="
    h-5
    w-5
    rounded-md
    border-gray-300
    accent-blue-500
    shadow-sm
  "
                />
              </div>
            )}
            <div className="ml-3">
              <h2 className="text-lg font-medium">I AGREE</h2>
              <h4 className="text-sm text-blue-700 font-bold">
                By checking this box you accept the terms and conditions
              </h4>
            </div>
          </div>
        </DialogBody>
        <DialogFooter>
          {isVisible && (
            <button
              type="button"
              disabled={!checked}
              className={`ml-auto px-4 py-2 rounded text-white ${
                checked
                  ? 'bg-blue-600 hover:bg-blue-700'
                  : 'bg-gray-400 cursor-not-allowed'
              }`}
              onClick={() => {
                if (!checked) return;

                onAccept();
                setOpen(false);
              }}
            >
              Accept
            </button>
          )}
        </DialogFooter>
      </Dialog>
    </>
  );
};
