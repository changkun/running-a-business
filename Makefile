# Build, check, and publish the book. The engine is bookkit, a checkout beside this
# repository (see book.config.ts).
#   make dev       build the working tree, serve http://localhost:4400, rebuild on change
#   make build     strict build of the working tree into _site/
#   make test      the type check and the tests of the figures' arithmetic
#   make check     build from the last commit, then load every page in a browser
#   make deploy    strict build from the last commit, check, publish
#   make og        draw the link-preview images again after a change of cover or title
# A published build reads the last commit, never the working tree.

HOST ?= changkunde
DEST ?= /www/changkun.de/running-a-business/
BASE ?= /running-a-business/
SNAPSHOT ?= .cache/snapshot
LANGS = $(patsubst %/book.yml,%,$(wildcard zh/book.yml en/book.yml))
BOOKKIT = node node_modules/bookkit/bin/bookkit.ts

node_modules: package.json
	npm install

dev: node_modules
	npm run dev

build: node_modules
	npm run build

test: node_modules
	npm run typecheck
	npm test

og: node_modules
	$(BOOKKIT) og-image zh
	test ! -f en/book.yml || $(BOOKKIT) og-image en

snapshot: node_modules
	rm -rf $(SNAPSHOT) && mkdir -p $(SNAPSHOT)
	git archive HEAD | tar -x -C $(SNAPSHOT)
	ln -s $(CURDIR)/node_modules $(SNAPSHOT)/node_modules

site: snapshot
	cd $(SNAPSHOT) && $(BOOKKIT) build --out $(CURDIR)/_site

# The parts of the check that need the built pages do not depend on one another.
check: test site
	$(MAKE) -j3 check-shots check-sweep check-bounce check-lines check-text

check-shots:
	$(BOOKKIT) shots --all
check-sweep:
	$(BOOKKIT) sweep $(foreach l,$(LANGS),$(l)/index.html $(l)/principles/03-unit-economics.html) --base $(BASE)
check-bounce:
	$(BOOKKIT) bounce zh/principles/03-unit-economics.html --base $(BASE)
check-lines:
	node tools/lastline.ts
check-text:
	cd $(SNAPSHOT) && python3 tools/check_text.py $(CURDIR)/_site

deploy: check
	rsync -az --delete _site/ $(HOST):$(DEST)
	@echo "published to https://changkun.de/running-a-business/"

.PHONY: dev build test og snapshot site check check-shots check-sweep check-bounce check-lines check-text deploy
