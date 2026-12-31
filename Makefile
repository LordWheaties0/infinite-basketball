GAME := Infinite-Basketball-10.0-RC.html

.PHONY: build
build: $(GAME) manifest.webmanifest icon-192.png icon-512.png sw.js
	cp $(GAME) index.html
	cmp $(GAME) index.html
	@revision=$$({ cat index.html manifest.webmanifest icon-192.png icon-512.png; sed '/^const revision =/d' sw.js; } | sha256sum | cut -d' ' -f1); \
	sed -i "s/^const revision = .*/const revision = '$$revision'/" sw.js
